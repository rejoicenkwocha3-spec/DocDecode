import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient as createAdmin } from "@supabase/supabase-js";
import { planByAmount } from "@/lib/plans";

export const runtime = "nodejs";

/** Verifies Stripe's `Stripe-Signature` header (HMAC-SHA256 over `${t}.${payload}`, 5 minute tolerance). */
function verify(payload: string, header: string, secret: string): boolean {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts.t; const sig = parts.v1;
  if (!t || !sig) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !serviceKey) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });

  const payload = await req.text();
  if (!verify(payload, req.headers.get("stripe-signature") ?? "", secret)) return NextResponse.json({ error: "Bad signature." }, { status: 400 });

  const event = JSON.parse(payload);
  if (event.type !== "checkout.session.completed") return NextResponse.json({ received: true });

  const s = event.data.object;
  if (s.payment_status !== "paid") return NextResponse.json({ received: true, ignored: "unpaid" });
  const plan = planByAmount(s.amount_total);
  if (!plan) return NextResponse.json({ received: true, ignored: "unknown amount" });

  const admin = createAdmin(process.env.NEXT_PUBLIC_SUPABASE_URL!, serviceKey, { auth: { persistSession: false } });

  // Resolve the user: client_reference_id (set by our upgrade button) first, then email.
  let userId: string | null = s.client_reference_id ?? null;
  const email: string | null = s.customer_details?.email ?? s.customer_email ?? null;
  if (!userId && email) userId = (await admin.from("profiles").select("id").eq("email", email).maybeSingle()).data?.id ?? null;

  // Idempotent: the unique stripe_session_id prevents a retried event from granting credits twice.
  const { error: subErr } = await admin.from("subscriptions").insert({
    user_id: userId, plan: plan.id, status: "active", amount_cents: s.amount_total, stripe_session_id: s.id, customer_email: email,
  });
  if (subErr?.code === "23505") return NextResponse.json({ received: true, duplicate: true });
  if (subErr) return NextResponse.json({ error: "Could not record subscription." }, { status: 500 });

  if (userId) {
    const { data: prof } = await admin.from("profiles").select("credits_total").eq("id", userId).single();
    await admin.from("profiles").update({ plan: plan.id, credits_total: (prof?.credits_total ?? 0) + plan.credits }).eq("id", userId);
  }
  return NextResponse.json({ received: true });
}
