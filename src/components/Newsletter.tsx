"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    const { error } = await createClient().from("newsletter_subscribers").insert({ email });
    setState(error && error.code !== "23505" ? "error" : "done");
  }
  if (state === "done") return <p className="text-[15px] text-brand-03">Thanks! You are subscribed.</p>;
  return (
    <form onSubmit={submit} className="flex w-full max-w-[420px] flex-col gap-2">
      <div className="flex">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-label="Email"
          className="h-10 min-w-0 flex-1 border border-white/20 bg-white/5 px-3 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-brand-03" />
        <button disabled={state === "busy"} className="h-10 bg-brand-03 px-5 text-[15px] font-medium text-brand-01 hover:bg-white disabled:opacity-60">Subscribe</button>
      </div>
      {state === "error" && <p className="text-[13px] text-red-300">Could not subscribe. Please try again.</p>}
      <p className="text-[13px] text-white/50">Unsubscribe anytime. <a href="/privacy" className="underline">Privacy Policy</a></p>
    </form>
  );
}
