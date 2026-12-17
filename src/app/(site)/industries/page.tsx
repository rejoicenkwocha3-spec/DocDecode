import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, Container, H2, Lead } from "@/components/ui";
import { INDUSTRIES } from "@/lib/content";

export const metadata: Metadata = { title: "Industries" };
export default function Industries() {
  return (
    <>
      <section className="grid-bg border-b border-stone-200 py-24 text-center">
        <Container><h1 className="h-display text-[56px] text-stone-900 md:text-[88px]">Every industry that runs on documents.</h1>
          <Lead className="mx-auto mt-8 max-w-[680px]">See how teams in regulated and document-heavy fields use DocDecode.</Lead></Container>
      </section>
      <section className="py-20">
        <Container className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className="group border border-stone-200 bg-white p-8 transition-colors hover:border-brand-02">
              <h2 className="h-display text-[32px] text-stone-900">{i.name}</h2>
              <p className="mt-3 text-[16px] leading-6 text-stone-500">{i.lead}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-brand-02">Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </Container>
      </section>
      <section className="border-t border-stone-200 py-20 text-center"><Container><H2>Ready to decode your documents?</H2><div className="mt-8 flex justify-center gap-3"><Button href="/signup" size="lg" arrow>Get started</Button><Button href="/login" size="lg" variant="outline">Sign in</Button></div></Container></section>
    </>
  );
}
