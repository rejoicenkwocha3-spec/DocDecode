import { notFound } from "next/navigation";
import ResultView from "@/components/ResultView";
import { createClient } from "@/lib/supabase/server";

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: job } = await (await createClient()).from("jobs").select("*").eq("id", id).maybeSingle();
  if (!job) notFound();
  return <div className="mx-auto max-w-[1100px]"><ResultView job={job} /></div>;
}
