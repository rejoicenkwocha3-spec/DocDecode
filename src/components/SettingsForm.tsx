"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "./ui";

const input = "mt-1.5 h-11 w-full border border-stone-300 bg-white px-3 text-[15px] outline-none focus:border-brand-02";
export default function SettingsForm({ id, email, name, company }: { id: string; email: string; name: string; company: string }) {
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr("");
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().from("profiles").update({ full_name: String(f.get("name")), company: String(f.get("company")) }).eq("id", id);
    error ? setErr(error.message) : setMsg("Saved.");
  }
  async function pw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr("");
    const p = String(new FormData(e.currentTarget).get("password"));
    const { error } = await createClient().auth.updateUser({ password: p });
    if (error) setErr(error.message); else { setMsg("Password updated."); e.currentTarget.reset(); }
  }
  return (
    <div className="space-y-10">
      {msg && <p role="status" className="border border-green-200 bg-green-50 p-3 text-[14px] text-green-800">{msg}</p>}
      {err && <p role="alert" className="border border-red-200 bg-red-50 p-3 text-[14px] text-red-700">{err}</p>}
      <form onSubmit={save} className="space-y-5 border border-stone-200 bg-white p-6">
        <h2 className="text-[18px] font-medium">Profile</h2>
        <label className="block text-[14px] font-medium text-stone-700">Email<input value={email} disabled className={`${input} bg-stone-100 text-stone-500`} /></label>
        <label className="block text-[14px] font-medium text-stone-700">Full name<input name="name" defaultValue={name} className={input} /></label>
        <label className="block text-[14px] font-medium text-stone-700">Company<input name="company" defaultValue={company} className={input} /></label>
        <Button type="submit">Save changes</Button>
      </form>
      <form onSubmit={pw} className="space-y-5 border border-stone-200 bg-white p-6">
        <h2 className="text-[18px] font-medium">Change password</h2>
        <label className="block text-[14px] font-medium text-stone-700">New password<input name="password" type="password" minLength={8} required autoComplete="new-password" className={input} /></label>
        <Button type="submit" variant="dark">Update password</Button>
      </form>
    </div>
  );
}
