"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, DollarSign, HeartPulse, ShieldCheck, Scale } from "lucide-react";
import { PRODUCTS, INDUSTRIES } from "@/lib/content";
import { ICONS, PixelCluster, Button } from "./ui";

export function ToolTabs() {
  const tools = PRODUCTS.filter((p) => ["parse", "extract", "split", "fill"].includes(p.slug));
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto mt-14 grid max-w-[1200px] gap-10 text-left lg:grid-cols-[1.1fr_1fr]">
      <div className="border-t border-dashed border-stone-300">
        {tools.map((t, i) => {
          const Icon = ICONS[t.icon];
          const on = i === active;
          return (
            <div key={t.slug} className="border-b border-dashed border-stone-300 py-6">
              <button onClick={() => setActive(i)} className="flex w-full items-center gap-3 text-left" aria-expanded={on}>
                <Icon size={26} style={{ color: t.color }} strokeWidth={1.5} />
                <span className="text-[28px] font-medium" style={{ color: t.color }}>{t.name}</span>
              </button>
              <div className={`grid pl-[38px] transition-all duration-300 ${on ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="text-[17px] leading-[1.6] text-stone-500">{t.short}</p>
                  <Link href={`/${t.slug}`} className="mt-4 inline-flex items-center gap-2 text-[16px] font-medium" style={{ color: t.color }}>Learn more <ArrowRight size={16} /></Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="relative hidden min-h-[360px] items-center justify-center border border-stone-200 bg-white lg:flex">
        <div className="dots absolute inset-0 opacity-50" />
        <div key={active} className="relative flex flex-col items-center gap-6 animate-rise">
          {(() => { const Icon = ICONS[tools[active].icon]; return <Icon size={72} strokeWidth={1} style={{ color: tools[active].color }} />; })()}
          <PixelCluster />
          <span className="font-mono text-[14px] uppercase tracking-[.2em] text-stone-500">{tools[active].name}</span>
        </div>
      </div>
    </div>
  );
}

const TAB_ICONS = { finance: DollarSign, healthcare: HeartPulse, insurance: ShieldCheck, legal: Scale } as const;
const TAB_COPY: Record<string, string> = {
  finance: "Extract key figures from investor decks, large spreadsheets, filings and statements. DocDecode handles complex tables, charts and financial statements with care.",
  healthcare: "Read referrals, faxes and intake forms, then pull patient details into structured fields with evidence for every value.",
  insurance: "Split claim packets, classify incoming documents and extract the details your adjusters need, without rekeying.",
  legal: "Locate clauses, extract key terms and abstract long agreements, with the supporting text beside each answer.",
};
export function IndustryTabs() {
  const slugs = ["finance", "healthcare", "insurance", "legal"] as const;
  const [a, setA] = useState<(typeof slugs)[number]>("finance");
  const ind = INDUSTRIES.find((i) => i.slug === a)!;
  return (
    <div className="mx-auto mt-16 max-w-[1200px]">
      <div role="tablist" className="flex flex-wrap items-end gap-1 pl-4 md:pl-[8%]">
        {slugs.map((s) => {
          const Icon = TAB_ICONS[s]; const on = s === a;
          return (
            <button key={s} role="tab" aria-selected={on} onClick={() => setA(s)}
              className={`flex items-center gap-3 border border-b-0 px-4 py-3 text-[17px] font-medium capitalize transition-colors ${on ? "border-stone-300 bg-white text-stone-900" : "border-stone-200 bg-stone-100 text-stone-500 hover:text-stone-800"}`}>
              <span className={`flex size-8 items-center justify-center ${on ? "bg-brand-02 text-white" : "bg-stone-200"}`}><Icon size={16} /></span>{s}
            </button>
          );
        })}
      </div>
      <div className="border border-stone-300 bg-white p-2">
        <div key={a} className="animate-rise bg-stone-100 p-8 text-left md:p-12">
          <div className="text-[16px] text-brand-02">Use cases</div>
          <h3 className="h-display mt-4 text-[44px] text-stone-900 capitalize">{a}</h3>
          <p className="mt-5 max-w-[900px] text-[19px] leading-[1.6] text-stone-500">{TAB_COPY[a]}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {ind.cases.map((c) => (
              <div key={c.title} className="border border-stone-200 bg-white p-5">
                <div className="text-[16px] font-medium text-stone-800">{c.title}</div>
                <p className="mt-1.5 text-[15px] leading-6 text-stone-500">{c.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <Button href="/signup" variant="dark" arrow>Get started</Button>
            <Button href={`/industries/${a}`} variant="outline">Learn more</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
