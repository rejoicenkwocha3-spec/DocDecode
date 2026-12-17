"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, History, CreditCard, Settings, LogOut, Menu, X } from "lucide-react";
import { PRODUCTS } from "@/lib/content";
import { ICONS } from "./ui";

export default function AppShell({ email, name, plan, remaining, total, children }: { email: string; name: string; plan: string; remaining: number; total: number; children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const tools = PRODUCTS.filter((p) => p.slug !== "studio");
  const link = (href: string, label: string, Icon: React.ElementType, color?: string) => {
    const on = href === "/app" ? path === "/app" : path.startsWith(href);
    return (
      <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3 py-2 text-[14px] font-medium transition-colors ${on ? "bg-white text-stone-900 shadow-[inset_2px_0_0_#9d17a0]" : "text-stone-600 hover:bg-stone-200/60"}`}>
        <Icon size={17} style={color ? { color } : undefined} strokeWidth={1.6} />{label}
      </Link>
    );
  };
  const pct = total > 0 ? Math.min(100, Math.round((remaining / total) * 100)) : 0;
  const nav = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2.5 px-4 py-5"><Image src="/logo-sm.png" alt="" width={32} height={36} className="h-8 w-auto" /><span className="text-[20px] font-bold tracking-tight text-brand-01">DocDecode</span></Link>
      <nav className="flex-1 space-y-1 overflow-y-auto px-2">
        {link("/app", "Dashboard", LayoutDashboard)}
        <div className="px-3 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">Tools</div>
        {tools.map((t) => link(`/app/${t.slug}`, t.name, ICONS[t.icon], t.color))}
        <div className="px-3 pb-1 pt-5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">Account</div>
        {link("/app/history", "History", History)}
        {link("/app/billing", "Billing", CreditCard)}
        {link("/app/settings", "Settings", Settings)}
      </nav>
      <div className="m-3 border border-stone-200 bg-white p-4">
        <div className="flex justify-between text-[13px]"><span className="font-medium capitalize text-stone-700">{plan} plan</span><span className="font-mono text-stone-500">{remaining}/{total}</span></div>
        <div className="mt-2 h-1.5 bg-stone-200"><div className="h-full bg-brand-02" style={{ width: `${pct}%` }} /></div>
        <p className="mt-2 text-[12px] text-stone-500">page credits left</p>
        {plan === "free" || remaining < 50 ? <Link href="/app/billing" className="mt-3 block bg-brand-02 py-1.5 text-center text-[13px] font-medium text-white hover:bg-[#85108a]">Upgrade</Link> : null}
      </div>
      <div className="border-t border-stone-200 p-3">
        <div className="truncate px-1 text-[13px] font-medium text-stone-700">{name || email}</div>
        <div className="truncate px-1 text-[12px] text-stone-500">{email}</div>
        <form action="/auth/signout" method="post"><button className="mt-2 flex w-full items-center gap-2 px-1 py-1.5 text-[13px] text-stone-500 hover:text-stone-900"><LogOut size={15} />Sign out</button></form>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-stone-200 bg-stone-100 lg:block">{nav}</aside>
      <div className="flex items-center justify-between border-b border-stone-200 bg-stone-100 px-4 py-2 lg:hidden">
        <Link href="/app" className="flex items-center gap-2"><Image src="/logo-sm.png" alt="" width={28} height={32} className="h-7 w-auto" /><span className="font-bold text-brand-01">DocDecode</span></Link>
        <button onClick={() => setOpen(!open)} aria-label="Menu" className="p-2">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <div className="fixed inset-0 top-[49px] z-40 overflow-y-auto bg-stone-100 lg:hidden">{nav}</div>}
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
}
