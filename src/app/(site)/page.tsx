import Link from "next/link";
import { Eye, Sparkles, ListTree, Layers, FileType, Languages, Cpu, ScanLine, Plus, Shield, Grid3x3, ShieldCheck, Lock, KeyRound, Download } from "lucide-react";
import { Button, Container, H2, Lead, SectionLabel, PixelCluster, DiscStack } from "@/components/ui";
import { ToolTabs, IndustryTabs } from "@/components/HomeTabs";
import Faq from "@/components/Faq";
import { HOME_FAQS, ENTERPRISE, INDUSTRIES } from "@/lib/content";

const FEATURES = [
  { icon: Layers, title: "Layout extraction", body: "Handle everything from huge tables to handwritten forms while keeping page structure intact." },
  { icon: FileType, title: "File type support", body: "PDFs, images, spreadsheets exported as CSV, text and HTML, all through one workspace." },
  { icon: Languages, title: "Language support", body: "Read documents in many languages, including pages that mix more than one." },
  { icon: Cpu, title: "LLM optimised", body: "Retrieval-ready chunks and clean Markdown to make your data ready for AI." },
  { icon: ScanLine, title: "Image support", body: "Read scans, faxes and photographed pages, even when the quality is low." },
  { icon: Plus, title: "And much more", body: "Citations, confidence notes, job history and JSON export, ready on day one." },
];
const ENT_ICONS = [Lock, ShieldCheck, KeyRound, Download];

export default function Home() {
  return (
    <>
      {/* 1 Hero */}
      <section className="relative overflow-hidden border-b border-stone-200">
        <div className="grid-bg absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,transparent)] opacity-60" />
        <Container className="relative flex flex-col items-center px-6 py-20 text-center md:py-32">
          <h1 className="h-display animate-rise text-[56px] leading-[.98] text-stone-900 sm:text-[80px] md:text-[104px]">
            Decode documents<br />into <span className="font-mono text-[.92em] tracking-[-0.04em] text-brand-02">data.</span>
          </h1>
          <p className="mt-10 max-w-[760px] text-[18px] leading-[1.6] text-stone-500 md:text-[24px]">
            The document intelligence platform for teams who need accurate, verifiable results. One workspace for every document task.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Button href="/signup" size="lg" arrow>Get started</Button>
            <Button href="/login" size="lg" variant="outline">Sign in</Button>
          </div>
        </Container>
      </section>

      {/* 2 Industries strip */}
      <section className="border-b border-stone-200 py-14">
        <Container className="text-center">
          <p className="text-[17px] text-stone-500 md:text-[20px]">Built for teams where <span className="text-brand-02">accuracy</span> is non-negotiable.</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}><Link href={`/industries/${i.slug}`} className="h-display text-[24px] text-stone-400 transition-colors hover:text-brand-02 md:text-[30px]">{i.name}</Link></li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3 Toolbox */}
      <section className="py-20 md:py-28">
        <Container className="text-center">
          <H2>Free your data from documents.</H2>
          <Lead className="mt-5">A toolbox of focused tools for every document task.</Lead>
          <ToolTabs />
        </Container>
      </section>

      {/* 4 Industries tabs */}
      <section className="border-t border-stone-200 bg-stone-100/60 py-20 md:py-28">
        <Container className="text-center">
          <SectionLabel icon={Sparkles} color="#b45309">Use cases</SectionLabel>
          <H2 className="mt-5">Powering teams that work with documents.</H2>
          <Lead className="mx-auto mt-5 max-w-[640px]">Trusted where accuracy matters: finance, healthcare, legal, and more.</Lead>
          <div className="mt-8"><Button href="/signup" variant="dark" size="lg" arrow>Try your own</Button></div>
          <IndustryTabs />
        </Container>
      </section>

      {/* 5 How it works */}
      <section className="border-t border-stone-200 py-20 md:py-28">
        <Container>
          <div className="text-center">
            <SectionLabel icon={Sparkles} color="#4d7c0f">How it works</SectionLabel>
            <H2 className="mt-5">Built to read the way humans do.</H2>
            <Lead className="mx-auto mt-6 max-w-[760px]">DocDecode pairs OCR-style text capture with vision language models, so layout, tables and figures are read together instead of line by line.</Lead>
          </div>
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_440px_1fr]">
            <div className="space-y-12">
              {[[Eye, "See the whole document", "Layout, text, tables, figures and formatting are understood together, in context."], [Sparkles, "Reason through complex structure", "Dense tables, unusual layouts, annotations and formatting-dependent details are handled in one pass."]].map(([I, t, b]) => {
                const Icon = I as typeof Eye;
                return <div key={t as string}><div className="flex items-center gap-3 text-[22px] font-medium text-stone-800"><Icon size={22} strokeWidth={1.5} />{t as string}</div><p className="mt-3 text-[17px] leading-[1.6] text-stone-500">{b as string}</p></div>;
              })}
            </div>
            <DiscStack />
            <div>
              <div className="flex items-center gap-3 text-[22px] font-medium text-stone-800"><ListTree size={22} strokeWidth={1.5} />Produce structured, grounded output</div>
              <p className="mt-3 text-[17px] leading-[1.6] text-stone-500">Get clean structure, formatting and the supporting evidence for each value, ready for downstream workflows.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6 Formats band */}
      <section className="border-t border-stone-200 bg-brand-06/60 py-20">
        <Container className="text-center">
          <p className="text-[18px] text-stone-500">Works with</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {["PDF", "PNG", "JPEG", "WEBP", "TXT", "MD", "CSV", "HTML"].map((f) => (
              <span key={f} className="border border-stone-300 bg-white px-5 py-3 font-mono text-[18px] text-brand-01 md:text-[22px]">.{f.toLowerCase()}</span>
            ))}
          </div>
          <p className="h-display mt-8 text-[40px] text-stone-900 md:text-[64px]">Five tools. One workspace.</p>
          <PixelCluster className="mx-auto mt-8 w-fit" />
        </Container>
      </section>

      {/* 7 Features */}
      <section className="border-t border-stone-200 py-20 md:py-28">
        <Container>
          <div className="text-center">
            <SectionLabel icon={Grid3x3}>Features</SectionLabel>
            <H2 className="mt-5">The all-in-one document platform.</H2>
            <Lead className="mx-auto mt-6 max-w-[640px]">A wide feature set covers the long tail of your processing needs, out of the box.</Lead>
          </div>
          <div className="mt-14 grid border-l border-t border-stone-200 bg-white md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="group border-b border-r border-stone-200 p-8 transition-colors hover:bg-brand-06/50 md:p-10">
                <f.icon size={28} strokeWidth={1.4} className="text-brand-02" />
                <h3 className="mt-6 text-[20px] font-medium text-stone-900">{f.title}</h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-stone-500">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8 Secure */}
      <section className="border-t border-stone-200 bg-stone-100/60 py-20 md:py-28">
        <Container>
          <div className="text-center">
            <SectionLabel icon={Shield} color="#0f766e">Security</SectionLabel>
            <H2 className="mt-5">Private by design.</H2>
            <Lead className="mx-auto mt-6 max-w-[640px]">From storage to billing, your data is isolated to your account.</Lead>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ENTERPRISE.map((e, i) => { const I = ENT_ICONS[i]; return (
              <div key={e.title} className="border border-stone-200 bg-white p-7">
                <I size={24} strokeWidth={1.5} className="text-brand-02" />
                <h3 className="mt-5 text-[18px] font-medium text-stone-900">{e.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-stone-500">{e.body}</p>
              </div>); })}
          </div>
          <div className="mt-10 text-center"><Link href="/security" className="text-[16px] font-medium text-brand-02 underline underline-offset-4">Read about our security practices</Link></div>
        </Container>
      </section>

      {/* 9 FAQ */}
      <section className="border-t border-stone-200 py-20 md:py-28">
        <Container>
          <H2 className="mb-14 text-center">Questions, answered.</H2>
          <Faq items={HOME_FAQS} />
        </Container>
      </section>

      {/* 10 CTA */}
      <section className="grid-bg relative border-t border-stone-200 py-24 text-center md:py-32">
        <Container className="flex flex-col items-center">
          <PixelCluster className="mb-8" />
          <H2 className="max-w-[760px] text-[48px] md:text-[72px]">Make your first extraction in minutes.</H2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/signup" size="lg" arrow>Get started</Button>
            <Button href="/login" size="lg" variant="outline">Sign in</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
