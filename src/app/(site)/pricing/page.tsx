import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container, H2, Lead, Button } from "@/components/ui";
import Faq from "@/components/Faq";
import { PlanCards, Calculator } from "./PricingClient";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Pricing" };
const PRICING_FAQS = [
  { q: "How do page credits work?", a: "Every tool uses one credit per page processed. PDFs are counted by page; images and short text files count as one." },
  { q: "Do unused credits roll over?", a: "No. Paid plan credits apply to the plan period in which they are granted." },
  { q: "How do I get started for free?", a: "Create an account and you will receive 50 free page credits immediately. No card is required." },
  { q: "How is payment confirmed?", a: "Payments are processed by Stripe. Your plan is activated only after Stripe confirms the payment to our server, not simply when you return to the site." },
  { q: "Can I change or cancel my plan?", a: "Yes. Contact us from the contact page and we will help you change or cancel." },
  { q: "Who can I talk to about custom needs?", a: "Send us a message from the contact page and we will get back to you." },
];
const TABLE: [string, boolean[]][] = [
  ["Parse", [true, true, true, true]], ["Extract", [true, true, true, true]], ["Split", [true, true, true, true]], ["Classify", [true, true, true, true]], ["Fill", [true, true, true, true]],
  ["Job history and JSON export", [true, true, true, true]], ["Priority processing", [false, false, true, true]], ["Dedicated onboarding help", [false, false, false, true]],
];

export default async function Pricing() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let plan: string | undefined;
  if (user) plan = (await supabase.from("profiles").select("plan").eq("id", user.id).single()).data?.plan;
  return (
    <>
      <section className="grid-bg border-b border-stone-200 py-20 text-center md:py-28">
        <Container>
          <h1 className="h-display text-[48px] text-stone-900 md:text-[88px]">Start for free.<br />Scale on your terms.</h1>
          <Lead className="mx-auto mt-8 max-w-[700px]">From free credits to high-volume plans, choose the one that fits your team today and scales with you tomorrow.</Lead>
        </Container>
      </section>
      <section className="py-16 md:py-24"><Container><PlanCards userId={user?.id} email={user?.email} currentPlan={plan} /></Container></section>

      <section className="border-t border-stone-200 py-20">
        <Container>
          <div className="text-center"><H2>Compare plans</H2><Lead className="mt-4">Choose the plan that best fits your needs.</Lead></div>
          <div className="mx-auto mt-12 max-w-[1000px] overflow-x-auto border border-stone-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead className="bg-stone-100 text-stone-700"><tr><th className="p-4 font-medium">Features</th>{["Free", "Starter", "Growth", "Scale"].map((n) => <th key={n} className="p-4 text-center font-medium">{n}</th>)}</tr></thead>
              <tbody>
                <tr className="border-t border-stone-200"><td className="p-4 text-stone-600">Monthly page credits</td>{["50 (one-time)", "1,000", "2,500", "6,000"].map((c) => <td key={c} className="p-4 text-center font-mono text-[14px]">{c}</td>)}</tr>
                {TABLE.map(([f, v]) => (
                  <tr key={f} className="border-t border-stone-200"><td className="p-4 text-stone-600">{f}</td>{v.map((x, i) => <td key={i} className="p-4 text-center">{x ? <Check size={18} className="mx-auto text-brand-02" /> : <span className="text-stone-300">-</span>}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="border-t border-stone-200 bg-stone-100/60 py-20">
        <Container><div className="text-center"><H2>Calculate your pricing</H2><Lead className="mx-auto mt-4 max-w-[600px]">Pick your expected monthly volume and we will suggest a plan.</Lead></div><Calculator /></Container>
      </section>

      <section className="border-t border-stone-200 py-20">
        <Container><H2 className="mb-14 text-center">Questions, answered.</H2><Faq items={PRICING_FAQS} />
          <div className="mt-12 flex justify-center gap-3"><Button href="/signup" size="lg" arrow>Get started</Button><Button href="/login" size="lg" variant="outline">Sign in</Button></div></Container>
      </section>
    </>
  );
}
