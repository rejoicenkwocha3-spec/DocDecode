import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button, Container, H2, Lead, SectionLabel, ICONS, PixelCluster } from "@/components/ui";
import Faq from "@/components/Faq";
import { PRODUCTS, productBySlug, ENTERPRISE } from "@/lib/content";
import { Sparkles, ShieldCheck } from "lucide-react";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ product: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ product: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).product);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ product: string }> }) {
  const p = productBySlug((await params).product);
  if (!p) notFound();
  const Icon = ICONS[p.icon];
  return (
    <>
      <section className="grid-bg relative overflow-hidden border-b border-stone-200">
        <Container className="flex flex-col items-center py-20 text-center md:py-28">
          <SectionLabel icon={Sparkles} color={p.color}>Document work starts here</SectionLabel>
          <div className="mt-8 flex items-center gap-4" style={{ color: p.color }}>
            <Icon size={44} strokeWidth={1.25} />
            <h1 className="h-display text-[64px] text-stone-900 md:text-[104px]">{p.name}</h1>
          </div>
          <p className="mt-8 max-w-[760px] text-[18px] leading-[1.6] text-stone-500 md:text-[24px]">{p.tagline}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/signup" size="lg" arrow>Get started</Button>
            <Button href="/login" size="lg" variant="outline">Sign in</Button>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <div className="text-center"><H2>{p.usesTitle}</H2><Lead className="mx-auto mt-5 max-w-[700px]">{p.usesSub}</Lead></div>
          <div className="mt-14 grid border-l border-t border-stone-200 bg-white md:grid-cols-2 lg:grid-cols-3">
            {p.uses.map((u) => (
              <div key={u.title} className="border-b border-r border-stone-200 p-8 transition-colors hover:bg-brand-06/50">
                <span className="block h-1 w-8" style={{ background: p.color }} />
                <h3 className="mt-6 text-[20px] font-medium text-stone-900">{u.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-stone-500">{u.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone-200 bg-stone-100/60 py-20 md:py-28">
        <Container>
          <H2 className="text-center">Why teams choose {p.name}</H2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {p.why.map((w, i) => (
              <div key={w.title} className="border border-stone-200 bg-white p-8">
                <div className="font-mono text-[14px]" style={{ color: p.color }}>0{i + 1}</div>
                <h3 className="h-display mt-4 text-[28px] text-stone-900">{w.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-stone-500">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone-200 py-20 md:py-28">
        <Container>
          <H2 className="text-center">How {p.name} works in {p.steps.length === 4 ? "four" : "three"} steps</H2>
          <ol className={`mt-14 grid gap-px border border-stone-200 bg-stone-200 ${p.steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {p.steps.map((s, i) => (
              <li key={s.title} className="bg-stone-50 p-8">
                <span className="flex size-10 items-center justify-center font-mono text-[15px] text-white" style={{ background: p.color }}>{i + 1}</span>
                <h3 className="mt-6 text-[20px] font-medium text-stone-900">{s.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-stone-500">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-stone-200 bg-brand-06/50 py-20 md:py-24">
        <Container>
          <div className="text-center"><SectionLabel icon={ShieldCheck} color="#0f766e">Private by design</SectionLabel><H2 className="mt-5">Secure from day one</H2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ENTERPRISE.map((e) => (
              <div key={e.title} className="border border-stone-200 bg-white p-6"><h3 className="text-[17px] font-medium text-stone-900">{e.title}</h3><p className="mt-2 text-[15px] leading-6 text-stone-500">{e.body}</p></div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone-200 py-20 md:py-28">
        <Container><H2 className="mb-14 text-center">Common questions about {p.name}</H2><Faq items={p.faqs} /></Container>
      </section>

      <section className="grid-bg border-t border-stone-200 py-24 text-center">
        <Container className="flex flex-col items-center">
          <PixelCluster className="mb-8" />
          <H2 className="max-w-[760px]">{p.ctaTitle}</H2>
          <Lead className="mt-5">{p.ctaBody}</Lead>
          <div className="mt-10 flex gap-3"><Button href="/signup" size="lg" arrow>Get started</Button><Button href="/login" size="lg" variant="outline">Sign in</Button></div>
        </Container>
      </section>
    </>
  );
}
