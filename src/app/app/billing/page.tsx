import { createClient } from "@/lib/supabase/server";
import { PlanCards } from "@/app/(site)/pricing/PricingClient";
import { planById } from "@/lib/plans";

export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: p }, { data: subs }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle(),
    supabase.from("subscriptions").select("plan, amount_cents, status, created_at").order("created_at", { ascending: false }),
  ]);
  const plan = planById(p?.plan ?? "free");
  return (
    <div className="mx-auto max-w-[1200px]">
      <h1 className="h-display text-[40px] text-stone-900">Billing</h1>
      <p className="mt-2 text-[17px] text-stone-500">Current plan: <strong className="text-stone-800">{plan.name}</strong> · {((p?.credits_total ?? 0) - (p?.credits_used ?? 0)).toLocaleString()} of {(p?.credits_total ?? 0).toLocaleString()} credits left</p>
      {sp.status === "success" && <p className="mt-6 border border-green-200 bg-green-50 p-4 text-[14px] text-green-800">Thanks! Your plan updates as soon as Stripe confirms the payment to our server. This normally takes a few seconds. Refresh to see it.</p>}
      <PlanCards userId={user!.id} email={user!.email} currentPlan={p?.plan ?? "free"} />
      <h2 className="mt-14 text-[18px] font-medium text-stone-800">Payment history</h2>
      <div className="mt-4 overflow-x-auto border border-stone-200 bg-white">
        <table className="w-full text-left text-[14px]"><thead className="bg-stone-100"><tr><th className="p-3 font-medium">Date</th><th className="p-3 font-medium">Plan</th><th className="p-3 font-medium">Amount</th><th className="p-3 font-medium">Status</th></tr></thead>
          <tbody>{(subs ?? []).length ? subs!.map((s, i) => <tr key={i} className="border-t border-stone-200"><td className="p-3">{new Date(s.created_at).toLocaleDateString()}</td><td className="p-3 capitalize">{s.plan}</td><td className="p-3 font-mono">${((s.amount_cents ?? 0) / 100).toFixed(2)}</td><td className="p-3">{s.status}</td></tr>) : <tr><td colSpan={4} className="p-6 text-center text-stone-500">No payments yet.</td></tr>}</tbody></table>
      </div>
      <p className="mt-4 text-[13px] text-stone-500">Plans are activated only after Stripe confirms payment to our server. To change or cancel a plan, use the contact page.</p>
    </div>
  );
}
