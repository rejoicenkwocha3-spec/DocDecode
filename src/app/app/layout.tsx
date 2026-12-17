import { redirect } from "next/navigation";
import AppShell from "@/components/AppShell";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Workspace", robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: p } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
  return (
    <AppShell email={user.email ?? ""} name={p?.full_name ?? ""} plan={p?.plan ?? "free"} total={p?.credits_total ?? 0} remaining={(p?.credits_total ?? 0) - (p?.credits_used ?? 0)}>
      {children}
    </AppShell>
  );
}
