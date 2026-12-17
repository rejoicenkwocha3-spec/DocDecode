import Link from "next/link";

export interface JobRow { id: string; operation: string; file_name: string; pages: number; status: string; created_at: string }
const badge: Record<string, string> = { completed: "bg-green-100 text-green-800", failed: "bg-red-100 text-red-800", processing: "bg-amber-100 text-amber-800" };

export function JobsTable({ jobs }: { jobs: JobRow[] }) {
  if (!jobs.length) return <div className="border border-dashed border-stone-300 bg-white p-10 text-center text-[15px] text-stone-500">No jobs yet. Run a tool and your results will appear here.</div>;
  return (
    <div className="overflow-x-auto border border-stone-200 bg-white">
      <table className="w-full min-w-[560px] text-left text-[14px]">
        <thead className="bg-stone-100 text-stone-600"><tr><th className="p-3 font-medium">File</th><th className="p-3 font-medium">Tool</th><th className="p-3 font-medium">Pages</th><th className="p-3 font-medium">Status</th><th className="p-3 font-medium">When</th></tr></thead>
        <tbody>{jobs.map((j) => (
          <tr key={j.id} className="border-t border-stone-200 hover:bg-stone-50">
            <td className="max-w-[260px] truncate p-3"><Link href={`/app/jobs/${j.id}`} className="font-medium text-brand-02 hover:underline">{j.file_name}</Link></td>
            <td className="p-3 capitalize">{j.operation}</td><td className="p-3 font-mono">{j.pages}</td>
            <td className="p-3"><span className={`px-2 py-0.5 text-[12px] font-medium ${badge[j.status] ?? ""}`}>{j.status}</span></td>
            <td className="p-3 text-stone-500">{new Date(j.created_at).toLocaleString()}</td>
          </tr>))}</tbody>
      </table>
    </div>
  );
}
