"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/plans";
import { Button } from "@/components/ui";

export function PlanCards({ userId, email, currentPlan }: { userId?: string; email?: string; currentPlan?: string }) {
  return (
    <div className="mt-14 grid gap-px border border-stone-200 bg-stone-200 md:grid-cols-2 lg:grid-cols-4">
      {PLANS.map((p) => {
        const href = p.link ? `${p.link}?${new URLSearchParams({ ...(userId ? { client_reference_id: userId } : {}), ...(email ? { prefilled_email: email } : {}) })}` : undefined;
        const current = currentPlan === p.id;
        return (
          <div key={p.id} className={`flex flex-col p-8 ${p.popular ? "bg-brand-06" : "bg-stone-50"}`}>
            <div className="flex items-center justify-between"><h2 className="h-display text-[34px] text-stone-900">{p.name}</h2>{p.popular && <span className="bg-brand-02 px-2 py-1 text-[12px] font-medium text-white">Popular</span>}</div>
            <p className="mt-2 min-h-[48px] text-[15px] leading-6 text-stone-500">{p.blurb}</p>
            <div className="mt-6 flex items-baseline gap-1"><span className="h-display text-[56px] text-stone-900">${p.price}</span><span className="text-[15px] text-stone-500">{p.price ? "/ month" : "to start"}</span></div>
            <p className="mt-1 font-mono text-[13px] text-brand-02">{p.credits.toLocaleString()} page credits{p.price ? " / mo" : ""}</p>
            <div className="mt-6">
              {current ? <Button variant="outline" className="w-full" disabled>Current plan</Button>
                : p.price === 0 ? <Button href="/signup" variant="dark" className="w-full">Get started</Button>
                : userId ? <a href={href} className="inline-flex h-10 w-full items-center justify-center bg-brand-02 px-5 text-[15px] font-medium text-white hover:bg-[#85108a]">Upgrade to {p.name}</a>
                : <Button href="/signup" className="w-full">Get started</Button>}
            </div>
            <ul className="mt-8 space-y-3">
              {p.features.map((f) => <li key={f} className="flex gap-3 text-[15px] leading-6 text-stone-600"><Check size={18} className="mt-0.5 shrink-0 text-brand-02" />{f}</li>)}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

const TOOLS = ["Parse", "Extract", "Split", "Classify", "Fill"];
export function Calculator() {
  const [pages, setPages] = useState(2000);
  const plan = [...PLANS].filter((p) => p.price > 0).find((p) => p.credits >= pages);
  const over = !plan;
  return (
    <div className="mx-auto mt-10 grid max-w-[1000px] gap-px border border-stone-200 bg-stone-200 md:grid-cols-[1.3fr_1fr]">
      <div className="bg-white p-8">
        <label htmlFor="pages" className="text-[15px] font-medium text-stone-700">Pages per month</label>
        <input id="pages" type="range" min={50} max={8000} step={50} value={pages} onChange={(e) => setPages(+e.target.value)} className="mt-4 w-full accent-[#9d17a0]" />
        <div className="mt-2 flex justify-between font-mono text-[13px] text-stone-400"><span>50</span><span>8,000</span></div>
        <p className="mt-6 text-[14px] text-stone-500">Every tool ({TOOLS.join(", ")}) uses 1 credit per page.</p>
      </div>
      <div className="flex flex-col justify-center bg-brand-06 p-8">
        <p className="text-[15px] text-stone-500">Estimate for {pages.toLocaleString()} pages / month</p>
        {over ? <p className="h-display mt-2 text-[32px] text-stone-900">Over Scale limits. Contact us.</p> : <><p className="h-display mt-2 text-[56px] text-stone-900">${plan!.price}<span className="text-[18px] text-stone-500"> / mo</span></p><p className="text-[15px] text-stone-600">Best fit: {plan!.name} plan ({plan!.credits.toLocaleString()} credits)</p></>}
        <div className="mt-5"><Button href="/signup" arrow>Get started</Button></div>
      </div>
    </div>
  );
}
