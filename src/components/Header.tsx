"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV } from "@/lib/content";
import { Button } from "./ui";
import { ICONS } from "./ui";
import { PRODUCTS } from "@/lib/content";

type Item = { href: string; label: string; desc?: string };

function Dropdown({ label, items, wide }: { label: string; items: Item[]; wide?: boolean }) {
  return (
    <div className="group relative">
      <button className="flex h-[60px] items-center gap-1 px-2 text-[14px] font-medium text-stone-500 hover:text-stone-800">
        {label} <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
      </button>
      <div className="invisible absolute left-1/2 top-[56px] z-50 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className={`border border-stone-200 bg-white p-2 shadow-[0_20px_40px_-20px_rgba(51,6,52,.25)] ${wide ? "w-[420px]" : "w-[260px]"}`}>
          {items.map((it) => {
            const p = PRODUCTS.find((x) => it.href === `/${x.slug}`);
            const Icon = p ? ICONS[p.icon] : null;
            return (
              <Link key={it.href} href={it.href} className="flex items-start gap-3 px-3 py-2.5 hover:bg-stone-100">
                {Icon && <Icon size={18} style={{ color: p!.color }} className="mt-0.5 shrink-0" />}
                <span>
                  <span className="block text-[14px] font-medium text-stone-800">{it.label}</span>
                  {it.desc && <span className="mt-0.5 block text-[13px] leading-[18px] text-stone-500">{it.desc}</span>}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Header({ signedIn = false }: { signedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-center gap-2.5" aria-label="DocDecode home">
          <Image src="/logo-sm.png" alt="" width={36} height={40} priority className="h-9 w-auto" />
          <span className="text-[24px] font-bold tracking-tight text-brand-01">DocDecode</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          <Dropdown label="Product" wide items={NAV.product} />
          <Dropdown label="Industries" items={[{ href: "/industries", label: "All industries" }, ...NAV.industries]} />
          <Link href="/security" className="flex h-[60px] items-center px-2 text-[14px] font-medium text-stone-500 hover:text-stone-800">Security</Link>
          <Dropdown label="Resources" items={NAV.resources} />
          <Link href="/pricing" className="flex h-[60px] items-center px-2 text-[14px] font-medium text-stone-500 hover:text-stone-800">Pricing</Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {signedIn ? <Button href="/app" variant="dark">Dashboard</Button> : (<>
            <Button href="/login" variant="outline">Sign in</Button>
            <Button href="/signup" variant="dark">Get started</Button>
          </>)}
        </div>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-60px)] overflow-y-auto border-t border-stone-200 bg-stone-50 px-6 pb-8 lg:hidden">
          {[["Product", NAV.product], ["Industries", NAV.industries], ["Resources", NAV.resources]].map(([t, items]) => (
            <div key={t as string} className="border-b border-stone-200 py-4">
              <div className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-stone-400">{t as string}</div>
              {(items as Item[]).map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)} className="block py-2 text-[16px] font-medium text-stone-700">{i.label}</Link>)}
            </div>
          ))}
          <Link href="/security" onClick={() => setOpen(false)} className="block border-b border-stone-200 py-4 text-[16px] font-medium text-stone-700">Security</Link>
          <Link href="/pricing" onClick={() => setOpen(false)} className="block py-4 text-[16px] font-medium text-stone-700">Pricing</Link>
          <div className="flex gap-3">
            {signedIn ? <Button href="/app" variant="dark" className="flex-1">Dashboard</Button> : (<>
              <Button href="/login" variant="outline" className="flex-1">Sign in</Button>
              <Button href="/signup" variant="dark" className="flex-1">Get started</Button>
            </>)}
          </div>
        </div>
      )}
    </header>
  );
}
