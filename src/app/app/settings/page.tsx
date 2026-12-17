import { createClient } from "@/lib/supabase/server";
import SettingsForm from "@/components/SettingsForm";

export const metadata = { title: "Settings" };
export default async function Settings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: p } = await supabase.from("profiles").select("full_name, company").eq("id", user!.id).maybeSingle();
  return (
    <div className="mx-auto max-w-[640px]">
      <h1 className="h-display text-[40px] text-stone-900">Settings</h1>
      <p className="mb-8 mt-2 text-[17px] text-stone-500">Manage your profile and password.</p>
      <SettingsForm id={user!.id} email={user!.email ?? ""} name={p?.full_name ?? ""} company={p?.company ?? ""} />
    </div>
  );
}
