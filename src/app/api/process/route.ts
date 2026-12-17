import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateJson, GeminiError } from "@/lib/gemini";
import { ACCEPTED, MAX_BYTES, buildPrompt, countPages, extOf, isTextMime, paramSchema, validateParams } from "@/lib/process";

export const runtime = "nodejs";
export const maxDuration = 120;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return fail("Please sign in.", 401);

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!form || !(file instanceof File)) return fail("Attach a file to process.", 400);

  const parsed = paramSchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) return fail("Invalid request.", 400);
  const op = parsed.data.operation;
  const v = validateParams(op, parsed.data);
  if (!v.ok) return fail(v.error, 400);

  const mime = ACCEPTED[extOf(file.name)];
  if (!mime) return fail("Unsupported file type. Use PDF, PNG, JPEG, WEBP, TXT, MD, CSV or HTML.", 415);
  if (file.size > MAX_BYTES) return fail("File is larger than 15 MB.", 413);
  if (file.size === 0) return fail("The file is empty.", 400);

  const buf = Buffer.from(await file.arrayBuffer());
  const pages = countPages(buf, mime);

  // Check the balance before doing any work.
  const { data: profile } = await supabase.from("profiles").select("credits_total, credits_used").eq("id", user.id).single();
  const remaining = (profile?.credits_total ?? 0) - (profile?.credits_used ?? 0);
  if (remaining < pages) return fail(`This document needs ${pages} credit${pages === 1 ? "" : "s"} but you have ${Math.max(0, remaining)}. Upgrade your plan to continue.`, 402);

  // Store the original file privately under the user's folder.
  const safeName = file.name.replace(/[^\w.\-]+/g, "_");
  const path = `${user.id}/${Date.now()}-${safeName}`;
  const up = await supabase.storage.from("documents").upload(path, buf, { contentType: mime });

  const { data: job, error: jobErr } = await supabase.from("jobs").insert({
    user_id: user.id, operation: op, file_name: file.name, file_path: up.error ? null : path, mime_type: mime, pages, credits: pages,
    status: "processing", params: { ...v.params },
  }).select("id").single();
  if (jobErr || !job) return fail("Could not create the job. Has the database schema been applied?", 500);

  try {
    const { system, prompt } = buildPrompt(op, v.params);
    const result = isTextMime(mime)
      ? await generateJson({ system, prompt: `${prompt}\n\nDOCUMENT (${file.name}):\n${buf.toString("utf8").slice(0, 400_000)}` })
      : await generateJson({ system, prompt, file: { mime, data: buf } });

    // Charge only after a successful result.
    const { data: charged } = await supabase.rpc("consume_credits", { n: pages });
    if (!charged) throw new GeminiError("Insufficient credits.", 402);

    await supabase.from("jobs").update({ status: "completed", result }).eq("id", job.id);
    return NextResponse.json({ id: job.id });
  } catch (e) {
    const msg = e instanceof GeminiError ? e.message : "Processing failed unexpectedly.";
    await supabase.from("jobs").update({ status: "failed", error: msg, credits: 0 }).eq("id", job.id);
    return NextResponse.json({ error: msg, id: job.id }, { status: e instanceof GeminiError ? e.status : 500 });
  }
}
