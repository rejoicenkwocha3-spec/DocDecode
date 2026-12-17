import { createClient } from "@/lib/supabase/server";
import { JobsTable } from "@/components/JobsTable";

export const metadata = { title: "History" };
export default async function History() {
  const { data: jobs } = await (await createClient()).from("jobs").select("id, operation, file_name, pages, status, created_at").order("created_at", { ascending: false }).limit(200);
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="h-display text-[40px] text-stone-900">History</h1>
      <p className="mb-8 mt-2 text-[17px] text-stone-500">Every run is saved with its settings and result.</p>
      <JobsTable jobs={jobs ?? []} />
    </div>
  );
}
