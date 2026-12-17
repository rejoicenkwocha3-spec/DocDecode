"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui";

const input = "h-11 w-full border border-stone-300 bg-white px-3 text-[15px] outline-none focus:border-brand-02";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy");
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("contact_messages").insert({ name: f.get("name"), email: f.get("email"), company: f.get("company") || null, message: f.get("message") });
    setState(error ? "error" : "done");
  }
  if (state === "done") return <div className="border border-stone-200 bg-white p-10 text-center"><h2 className="h-display text-[32px]">Thank you.</h2><p className="mt-3 text-stone-500">We received your message and will reply by email.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-5 border border-stone-200 bg-white p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-[14px] font-medium text-stone-700">Name<input name="name" required className={`${input} mt-1.5`} /></label>
        <label className="block text-[14px] font-medium text-stone-700">Work email<input name="email" type="email" required className={`${input} mt-1.5`} /></label>
      </div>
      <label className="block text-[14px] font-medium text-stone-700">Company<input name="company" className={`${input} mt-1.5`} /></label>
      <label className="block text-[14px] font-medium text-stone-700">How can we help?<textarea name="message" required rows={6} className="mt-1.5 w-full border border-stone-300 bg-white p-3 text-[15px] outline-none focus:border-brand-02" /></label>
      {state === "error" && <p className="text-[14px] text-red-600">Could not send your message. Please try again.</p>}
      <Button disabled={state === "busy"} type="submit">{state === "busy" ? "Sending..." : "Send message"}</Button>
    </form>
  );
}
