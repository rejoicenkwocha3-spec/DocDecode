import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button, Container, H2, Lead, PixelCluster } from "@/components/ui";
import { INDUSTRIES, industryBySlug } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = industryBySlug((await params).slug); return i ? { title: i.name, description: i.lead } : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = industryBySlug((await params).slug);
  if (!i) notFound();
  return (
    <>
      <section className="grid-bg border-b border-stone-200 py-24 text-center md:py-32">
        <Container>
          <p className="text-[15px] font-medium text-brand-02">{i.name}</p>
          <h1 className="h-display mx-auto mt-5 max-w-[960px] text-[52px] text-stone-900 md:text-[88px]">{i.headline}</h1>
          <Lead className="mx-auto mt-8 max-w-[760px] md:text-[22px]">{i.lead}</Lead>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><Button href="/signup" size="lg" arrow>Get started</Button><Button href="/login" size="lg" variant="outline">Sign in</Button></div>
        </Container>
      </section>
      <section className="py-20 md:py-28">
        <Container>
          <div className="text-center"><H2>Problems we solve</H2><Lead className="mx-auto mt-5 max-w-[700px]">{i.name} teams work with high-volume, high-complexity documents where accuracy, structure and context are non-negotiable.</Lead></div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {i.problems.map((p, n) => (
              <div key={p.title} className="flex gap-6 border border-stone-200 bg-white p-8">
                <span className="h-display text-[56px] leading-none text-brand-03">{n + 1}</span>
                <div><h3 className="text-[20px] font-medium text-stone-900">{p.title}</h3><p className="mt-2 text-[16px] leading-[1.6] text-stone-500">{p.body}</p></div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-stone-200 bg-stone-100/60 py-20 md:py-28">
        <Container>
          <div className="text-center"><H2>Your {i.name.toLowerCase()} document workflow</H2><Lead className="mx-auto mt-5 max-w-[700px]">DocDecode takes care of the hardest parts of document processing while preserving context.</Lead></div>
          <div className="mt-14 grid border-l border-t border-stone-200 bg-white md:grid-cols-2 lg:grid-cols-3">
            {i.capabilities.map((c) => (
              <div key={c.title} className="border-b border-r border-stone-200 p-8 hover:bg-brand-06/50"><span className="block h-1 w-8 bg-brand-02" /><h3 className="mt-6 text-[19px] font-medium text-stone-900">{c.title}</h3><p className="mt-2 text-[16px] leading-[1.6] text-stone-500">{c.body}</p></div>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-t border-stone-200 py-20 md:py-28">
        <Container>
          <H2 className="text-center">How teams put DocDecode to work</H2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {i.cases.map((c) => (<div key={c.title} className="border border-stone-200 bg-white p-8"><h3 className="h-display text-[28px] text-stone-900">{c.title}</h3><p className="mt-3 text-[16px] leading-[1.6] text-stone-500">{c.body}</p></div>))}
          </div>
        </Container>
      </section>
      <section className="grid-bg border-t border-stone-200 py-24 text-center"><Container className="flex flex-col items-center"><PixelCluster className="mb-8" /><H2>Try it on your own documents.</H2><div className="mt-10 flex gap-3"><Button href="/signup" size="lg" arrow>Get started</Button><Button href="/login" size="lg" variant="outline">Sign in</Button></div></Container></section>
    </>
  );
}
