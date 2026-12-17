import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { PRODUCTS } from "@/lib/content";
import { ICONS } from "@/components/ui";
import { JobsTable } from "@/components/JobsTable";

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: p }, { data: jobs }, { count }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle(),
    supabase.from("jobs").select("id, operation, file_name, pages, status, created_at").order("created_at", { ascending: false }).limit(6),
    supabase.from("jobs").select("id", { count: "exact", head: true }),
  ]);
  const remaining = (p?.credits_total ?? 0) - (p?.credits_used ?? 0);
  const stats = [["Credits left", remaining.toLocaleString()], ["Credits used", (p?.credits_used ?? 0).toLocaleString()], ["Documents processed", String(count ?? 0)], ["Plan", (p?.plan ?? "free").replace(/^./, (c: string) => c.toUpperCase())]];
  return (
    <div className="mx-auto max-w-[1100px]">
      <h1 className="h-display text-[40px] text-stone-900">Welcome{p?.full_name ? `, ${p.full_name.split(" ")[0]}` : ""}.</h1>
      <p className="mt-2 text-[17px] text-stone-500">Choose a tool to start decoding a document.</p>
      {!p && <p className="mt-6 border border-amber-300 bg-amber-50 p-4 text-[14px] text-amber-900">Your profile was not found. Apply <code>supabase/schema.sql</code> in the Supabase SQL editor, then sign out and back in.</p>}
      <div className="mt-8 grid gap-px border border-stone-200 bg-stone-200 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([k, v]) => <div key={k} className="bg-white p-5"><div className="text-[13px] text-stone-500">{k}</div><div className="h-display mt-1 text-[32px] text-stone-900">{v}</div></div>)}
      </div>
      <h2 className="mt-12 text-[18px] font-medium text-stone-800">Tools</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.filter((t) => t.slug !== "studio").map((t) => { const I = ICONS[t.icon]; return (
          <Link key={t.slug} href={`/app/${t.slug}`} className="group border border-stone-200 bg-white p-6 transition-colors hover:border-brand-02">
            <I size={26} strokeWidth={1.5} style={{ color: t.color }} />
            <h3 className="mt-4 text-[20px] font-medium text-stone-900">{t.name}</h3>
            <p className="mt-1 text-[14px] leading-5 text-stone-500">{t.short}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-02">Open <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
          </Link>); })}
      </div>
      <div className="mt-12 flex items-center justify-between"><h2 className="text-[18px] font-medium text-stone-800">Recent jobs</h2><Link href="/app/history" className="text-[14px] text-brand-02">View all</Link></div>
      <div className="mt-4"><JobsTable jobs={jobs ?? []} /></div>
    </div>
  );
}
