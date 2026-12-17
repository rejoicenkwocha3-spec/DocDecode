"use client";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mx-auto w-full max-w-[860px]">
      {items.map((it, i) => {
        const o = open === i;
        return (
          <div key={it.q} className={`py-6 ${i < items.length - 1 ? "border-b border-dashed border-stone-200" : ""}`}>
            <h3>
              <button onClick={() => setOpen(o ? null : i)} aria-expanded={o}
                className="flex w-full items-center justify-between gap-6 text-start text-[16px] font-medium leading-6 text-stone-700 md:gap-14 md:text-[18px] md:leading-7">
                {it.q}
                <span className="inline-flex size-9 shrink-0 items-center justify-center border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400">
                  <Plus size={16} className={`transition-transform duration-300 ${o ? "rotate-45" : ""}`} />
                </span>
              </button>
            </h3>
            <div className={`grid transition-all duration-300 ${o ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <p className="overflow-hidden pr-14 text-[16px] leading-6 text-stone-500">{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
