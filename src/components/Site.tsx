import Header from "./Header";
import Footer from "./Footer";
import { createClient } from "@/lib/supabase/server";

export default async function Site({ children }: { children: React.ReactNode }) {
  const { data: { user } } = await (await createClient()).auth.getUser();
  return (<><Header signedIn={!!user} /><main>{children}</main><Footer /></>);
}
