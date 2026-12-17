"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button, PixelCluster } from "./ui";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { title: string; sub: string; cta: string }> = {
  login: { title: "Welcome back", sub: "Sign in to your DocDecode workspace.", cta: "Sign in" },
  signup: { title: "Create your account", sub: "Get 50 free page credits. No card required.", cta: "Get started" },
  forgot: { title: "Reset your password", sub: "We will email you a reset link.", cta: "Send reset link" },
  reset: { title: "Choose a new password", sub: "Enter a new password for your account.", cta: "Update password" },
};
const input = "mt-1.5 h-11 w-full border border-stone-300 bg-white px-3 text-[15px] outline-none focus:border-brand-02";

function Form({ mode }: { mode: Mode }) {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/app";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const c = COPY[mode];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setMsg("");
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? ""), password = String(f.get("password") ?? "");
    const sb = createClient();
    const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next.startsWith("/") ? next : "/app"); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") ?? "") }, emailRedirectTo: `${origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.replace("/app"); router.refresh(); }
        else setMsg("Check your email to confirm your account, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error;
        router.replace("/app");
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong."); }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      {mode === "signup" && <label className="block text-[14px] font-medium text-stone-700">Full name<input name="name" required autoComplete="name" className={input} /></label>}
      {mode !== "reset" && <label className="block text-[14px] font-medium text-stone-700">Email<input name="email" type="email" required autoComplete="email" className={input} /></label>}
      {mode !== "forgot" && <label className="block text-[14px] font-medium text-stone-700">{mode === "reset" ? "New password" : "Password"}<input name="password" type="password" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} className={input} /></label>}
      {err && <p role="alert" className="border border-red-200 bg-red-50 p-3 text-[14px] text-red-700">{err}</p>}
      {msg && <p role="status" className="border border-green-200 bg-green-50 p-3 text-[14px] text-green-800">{msg}</p>}
      <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Please wait..." : c.cta}</Button>
      <div className="flex justify-between text-[14px] text-stone-500">
        {mode === "login" && <><Link href="/forgot-password" className="hover:text-brand-02">Forgot password?</Link><Link href="/signup" className="font-medium text-brand-02">Create account</Link></>}
        {mode === "signup" && <span>Already registered? <Link href="/login" className="font-medium text-brand-02">Sign in</Link></span>}
        {mode === "forgot" && <Link href="/login" className="font-medium text-brand-02">Back to sign in</Link>}
      </div>
    </form>
  );
}

export default function AuthForm({ mode }: { mode: Mode }) {
  const c = COPY[mode];
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-center px-6 py-12 md:px-16">
        <div className="mx-auto w-full max-w-[420px]">
          <Link href="/" className="mb-10 flex items-center gap-2.5"><Image src="/logo-sm.png" alt="" width={36} height={40} className="h-9 w-auto" /><span className="text-[24px] font-bold tracking-tight text-brand-01">DocDecode</span></Link>
          <h1 className="h-display text-[44px] text-stone-900">{c.title}</h1>
          <p className="mt-3 text-[17px] text-stone-500">{c.sub}</p>
          <Suspense><Form mode={mode} /></Suspense>
        </div>
      </div>
      <div className="relative hidden items-center justify-center overflow-hidden bg-brand-01 lg:flex">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(220,191,251,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(220,191,251,.3) 1px, transparent 1px)", backgroundSize: "62px 62px" }} />
        <div className="relative max-w-[460px] px-10 text-white">
          <PixelCluster className="mb-8" />
          <p className="h-display text-[52px] leading-[1.02]">Decode documents into <span className="font-mono text-brand-04">data.</span></p>
          <p className="mt-6 text-[18px] leading-[1.6] text-white/70">Parse, extract, split, classify and fill, with evidence for every value.</p>
        </div>
      </div>
    </div>
  );
}
