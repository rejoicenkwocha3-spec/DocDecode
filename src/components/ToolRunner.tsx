"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { UploadCloud, Loader2 } from "lucide-react";
import { Button } from "./ui";
import { ACCEPT_ATTR, MAX_BYTES, type Operation } from "@/lib/process";

const FIELD: Partial<Record<Operation, { name: string; label: string; ph: string; hint: string }>> = {
  extract: { name: "schema", label: "Fields to extract", ph: "invoice_number\ninvoice_date\nvendor_name: company that issued the invoice\ntotal\nline_items: array of description, quantity, unit_price", hint: "One field per line. Add a description after a colon, or paste a JSON schema." },
  split: { name: "sections", label: "Sections to find", ph: "Executive summary\nFinancial statements\nRisk factors\nAccount statement: one per account", hint: "One section type per line. Repeated sections are returned separately." },
  classify: { name: "categories", label: "Categories", ph: "Invoice\nContract: legal agreement between parties\nID document\nOther", hint: "At least two categories, one per line, with optional descriptions." },
  fill: { name: "instructions", label: "Values or instructions", ph: "Full name: Ada Obi\nDate of birth: 1990-04-12\nTick the box for 'Employed'", hint: "Use label: value lines or plain language. Fields without data stay unfilled." },
};

export default function ToolRunner({ op, name, remaining }: { op: Operation; name: string; remaining: number }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const f = FIELD[op];

  function pick(x: File | undefined | null) {
    setErr("");
    if (!x) return;
    if (x.size > MAX_BYTES) return setErr("File is larger than 15 MB.");
    setFile(x);
  }
  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return setErr("Choose a file first.");
    setBusy(true); setErr("");
    const fd = new FormData();
    fd.set("operation", op); fd.set("file", file);
    if (f) fd.set(f.name, text);
    try {
      const res = await fetch("/api/process", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(data.error ?? "Processing failed."); setBusy(false); return; }
      router.push(`/app/jobs/${data.id}`); router.refresh();
    } catch { setErr("Network error. Please try again."); setBusy(false); }
  }

  return (
    <form onSubmit={run} className="space-y-6">
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
        onClick={() => input.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && input.current?.click()}
        className={`cursor-pointer border-2 border-dashed p-10 text-center transition-colors ${drag ? "border-brand-02 bg-brand-06" : "border-stone-300 bg-white hover:border-brand-02"}`}>
        <UploadCloud className="mx-auto text-brand-02" size={34} strokeWidth={1.4} />
        <p className="mt-3 text-[16px] font-medium text-stone-800">{file ? file.name : "Drop a file here or click to browse"}</p>
        <p className="mt-1 text-[13px] text-stone-500">{file ? `${(file.size / 1024).toFixed(0)} KB` : "PDF, PNG, JPEG, WEBP, TXT, MD, CSV, HTML up to 15 MB"}</p>
        <input ref={input} type="file" accept={ACCEPT_ATTR} className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {f && (
        <label className="block">
          <span className="text-[14px] font-medium text-stone-700">{f.label}</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} required rows={7} placeholder={f.ph} className="mt-1.5 w-full border border-stone-300 bg-white p-3 font-mono text-[13px] leading-6 outline-none focus:border-brand-02" />
          <span className="mt-1 block text-[13px] text-stone-500">{f.hint}</span>
        </label>
      )}
      {err && <p role="alert" className="border border-red-200 bg-red-50 p-3 text-[14px] text-red-700">{err}</p>}
      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={busy || remaining < 1}>{busy ? <><Loader2 className="animate-spin" size={18} />Processing...</> : `Run ${name}`}</Button>
        <span className="text-[13px] text-stone-500">{remaining < 1 ? "No credits left. Upgrade to continue." : `1 credit per page · ${remaining} left`}</span>
      </div>
      {busy && <p className="text-[14px] text-stone-500">Reading your document. Long files can take a minute or two.</p>}
    </form>
  );
}
