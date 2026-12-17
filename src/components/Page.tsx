import { Container, Lead } from "./ui";
export function PageHero({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="grid-bg border-b border-stone-200 py-20 text-center md:py-28"><Container>
      {eyebrow && <p className="text-[15px] font-medium text-brand-02">{eyebrow}</p>}
      <h1 className="h-display mx-auto mt-4 max-w-[960px] text-[48px] text-stone-900 md:text-[80px]">{title}</h1>
      {lead && <Lead className="mx-auto mt-8 max-w-[700px]">{lead}</Lead>}
    </Container></section>
  );
}
export function Prose({ children }: { children: React.ReactNode }) {
  return <section className="py-16 md:py-24"><Container className="max-w-[820px]"><div className="space-y-5 text-[17px] leading-[1.7] text-stone-600 [&_h2]:h-display [&_h2]:mt-12 [&_h2]:text-[32px] [&_h2]:text-stone-900 [&_h3]:mt-8 [&_h3]:text-[19px] [&_h3]:font-medium [&_h3]:text-stone-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_code]:bg-stone-200/70 [&_code]:px-1.5 [&_code]:font-mono [&_code]:text-[14px] [&_a]:text-brand-02 [&_a]:underline">{children}</div></Container></section>;
}
