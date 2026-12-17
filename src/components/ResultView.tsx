"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Copy, Download, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

/* eslint-disable @typescript-eslint/no-explicit-any */
function Table({ headers, rows }: { headers: string[]; rows: any[][] }) {
  return (
    <div className="overflow-x-auto border border-stone-200"><table className="w-full text-left text-[13px]">
      <thead className="bg-stone-100"><tr>{headers.map((h, i) => <th key={i} className="p-2 font-medium">{String(h)}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-stone-200">{r.map((c, j) => <td key={j} className="p-2">{String(c ?? "")}</td>)}</tr>)}</tbody>
    </table></div>
  );
}
const conf = (c: unknown) => typeof c === "number" ? `${Math.round(c * 100)}%` : "-";

function Summary({ op, r }: { op: string; r: any }) {
  if (op === "parse") return (
    <div className="space-y-6">
      {r.tables?.length > 0 && <div><h3 className="mb-2 font-medium">Tables ({r.tables.length})</h3><div className="space-y-4">{r.tables.map((t: any, i: number) => <div key={i}><p className="mb-1 text-[12px] text-stone-500">Page {t.page}{t.caption ? ` · ${t.caption}` : ""}</p><Table headers={t.headers ?? []} rows={t.rows ?? []} /></div>)}</div></div>}
      <div><h3 className="mb-2 font-medium">Markdown</h3><pre className="max-h-[480px] overflow-auto whitespace-pre-wrap border border-stone-200 bg-white p-4 font-mono text-[13px] leading-6">{r.markdown}</pre></div>
      <div><h3 className="mb-2 font-medium">Chunks ({r.chunks?.length ?? 0})</h3><div className="space-y-2">{(r.chunks ?? []).slice(0, 50).map((c: any, i: number) => <div key={i} className="border border-stone-200 bg-white p-3 text-[13px]"><span className="font-mono text-[11px] text-brand-02">pp. {c.page_start}-{c.page_end}</span><p className="mt-1 line-clamp-4 whitespace-pre-wrap">{c.text}</p></div>)}</div></div>
    </div>);
  if (op === "extract") return (
    <div className="overflow-x-auto border border-stone-200 bg-white"><table className="w-full min-w-[620px] text-left text-[14px]">
      <thead className="bg-stone-100"><tr><th className="p-3 font-medium">Field</th><th className="p-3 font-medium">Value</th><th className="p-3 font-medium">Page</th><th className="p-3 font-medium">Evidence</th><th className="p-3 font-medium">Conf.</th></tr></thead>
      <tbody>{(r.fields ?? []).map((f: any, i: number) => <tr key={i} className="border-t border-stone-200 align-top"><td className="p-3 font-mono text-[13px]">{f.name}</td><td className="p-3">{f.value === null || f.value === undefined ? <span className="text-stone-400">null</span> : typeof f.value === "object" ? <pre className="max-w-[300px] overflow-auto text-[12px]">{JSON.stringify(f.value, null, 1)}</pre> : String(f.value)}</td><td className="p-3 font-mono">{f.page ?? "-"}</td><td className="max-w-[260px] p-3 text-[13px] text-stone-500">{f.evidence ?? "-"}</td><td className="p-3 font-mono">{conf(f.confidence)}</td></tr>)}</tbody>
    </table></div>);
  if (op === "split") return (<div className="space-y-4"><Table headers={["Section", "Start", "End", "Reason"]} rows={(r.sections ?? []).map((s: any) => [s.name, s.start_page, s.end_page, s.reason])} />{r.unassigned_pages?.length > 0 && <p className="text-[14px] text-stone-500">Unassigned pages: {r.unassigned_pages.join(", ")}</p>}</div>);
  if (op === "classify") return (
    <div className="space-y-5"><div className="border border-stone-200 bg-white p-6"><p className="text-[13px] text-stone-500">Label</p><p className="h-display text-[40px] text-brand-02">{r.label}</p><p className="font-mono text-[14px]">Confidence {conf(r.confidence)}</p><p className="mt-2 text-[15px] text-stone-600">{r.reason}</p></div>
      <Table headers={["Category", "Confidence"]} rows={(r.scores ?? []).map((s: any) => [s.category, conf(s.confidence)])} /></div>);
  if (op === "fill") return (
    <div className="space-y-6"><Table headers={["Field", "Page", "Value", "Filled", "Conf."]} rows={(r.fields ?? []).map((f: any) => [f.label, f.page ?? "-", typeof f.value === "boolean" ? (f.value ? "checked" : "unchecked") : f.value ?? "", f.filled ? "yes" : "no", conf(f.confidence)])} />
      {r.unfilled?.length > 0 && <p className="text-[14px] text-amber-800">Unfilled: {r.unfilled.join(", ")}</p>}
      <div><h3 className="mb-2 font-medium">Filled document (text)</h3><pre className="max-h-[420px] overflow-auto whitespace-pre-wrap border border-stone-200 bg-white p-4 font-mono text-[13px]">{r.filled_text}</pre></div></div>);
  return null;
}

export default function ResultView({ job }: { job: { id: string; operation: string; file_name: string; file_path: string | null; status: string; result: any; error: string | null; pages: number; created_at: string; params: any } }) {
  const router = useRouter();
  const [view, setView] = useState<"summary" | "json">("summary");
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(job.result, null, 2);

  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = `${job.file_name.replace(/\.[^.]+$/, "")}-${job.operation}.json`; a.click();
  }
  async function del() {
    if (!confirm("Delete this job and its stored file?")) return;
    const sb = createClient();
    if (job.file_path) await sb.storage.from("documents").remove([job.file_path]);
    await sb.from("jobs").delete().eq("id", job.id);
    router.replace("/app/history"); router.refresh();
  }
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="h-display break-all text-[34px] text-stone-900">{job.file_name}</h1>
          <p className="mt-1 text-[14px] capitalize text-stone-500">{job.operation} · {job.pages} page{job.pages === 1 ? "" : "s"} · {new Date(job.created_at).toLocaleString()}</p></div>
        <div className="flex gap-2">
          {job.status === "completed" && <>
            <button onClick={async () => { await navigator.clipboard.writeText(json); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="flex h-9 items-center gap-2 border border-stone-300 bg-white px-3 text-[14px] hover:border-stone-400"><Copy size={15} />{copied ? "Copied" : "Copy JSON"}</button>
            <button onClick={download} className="flex h-9 items-center gap-2 border border-stone-300 bg-white px-3 text-[14px] hover:border-stone-400"><Download size={15} />Download</button></>}
          <button onClick={del} className="flex h-9 items-center gap-2 border border-stone-300 bg-white px-3 text-[14px] text-red-700 hover:border-red-300"><Trash2 size={15} />Delete</button>
        </div>
      </div>
      {job.status === "failed" && <p role="alert" className="mt-6 border border-red-200 bg-red-50 p-4 text-[15px] text-red-700">{job.error ?? "This job failed."} No credits were charged.</p>}
      {job.status === "processing" && <p className="mt-6 border border-amber-200 bg-amber-50 p-4 text-[15px] text-amber-900">This job is still processing or was interrupted. Refresh in a moment.</p>}
      {job.status === "completed" && (<>
        <div className="mt-8 flex gap-1 border-b border-stone-200">
          {(["summary", "json"] as const).map((v) => <button key={v} onClick={() => setView(v)} className={`px-4 py-2 text-[14px] font-medium capitalize ${view === v ? "border-b-2 border-brand-02 text-stone-900" : "text-stone-500"}`}>{v === "json" ? "JSON" : "Results"}</button>)}
        </div>
        <div className="mt-6">{view === "json" ? <pre className="max-h-[640px] overflow-auto border border-stone-200 bg-white p-4 font-mono text-[12px] leading-5">{json}</pre> : <Summary op={job.operation} r={job.result} />}</div>
      </>)}
    </div>
  );
}
