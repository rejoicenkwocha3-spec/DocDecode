import { notFound } from "next/navigation";
import ToolRunner from "@/components/ToolRunner";
import { ICONS } from "@/components/ui";
import { PRODUCTS, productBySlug } from "@/lib/content";
import { createClient } from "@/lib/supabase/server";
import type { Operation } from "@/lib/process";

export default async function ToolPage({ params }: { params: Promise<{ tool: string }> }) {
  const slug = (await params).tool;
  const t = productBySlug(slug);
  if (!t || slug === "studio" || !PRODUCTS.includes(t)) notFound();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: p } = await supabase.from("profiles").select("credits_total, credits_used").eq("id", user!.id).maybeSingle();
  const I = ICONS[t.icon];
  return (
    <div className="mx-auto max-w-[820px]">
      <div className="flex items-center gap-3" style={{ color: t.color }}><I size={30} strokeWidth={1.4} /><h1 className="h-display text-[44px] text-stone-900">{t.name}</h1></div>
      <p className="mb-8 mt-2 text-[17px] text-stone-500">{t.tagline}</p>
      <ToolRunner op={slug as Operation} name={t.name} remaining={(p?.credits_total ?? 0) - (p?.credits_used ?? 0)} />
    </div>
  );
}
