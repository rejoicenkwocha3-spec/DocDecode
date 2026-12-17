import Link from "next/link";
import { ArrowRight, ScanText, Braces, Split, Tags, PenLine, LayoutPanelLeft, type LucideIcon } from "lucide-react";

export const ICONS: Record<string, LucideIcon> = { scan: ScanText, braces: Braces, split: Split, tags: Tags, pen: PenLine, layout: LayoutPanelLeft };

type Variant = "primary" | "dark" | "outline" | "ghost";
const base = "inline-flex items-center justify-center gap-2.5 font-medium whitespace-nowrap transition-colors duration-300 border";
const variants: Record<Variant, string> = {
  primary: "bg-brand-02 text-white border-brand-02 outline outline-1 outline-offset-2 outline-brand-02/0 hover:bg-[#85108a] ring-1 ring-inset ring-white/20",
  dark: "bg-stone-700 text-white border-stone-700 hover:bg-stone-800 ring-1 ring-inset ring-white/15",
  outline: "bg-white text-stone-700 border-stone-300 hover:border-stone-400 hover:text-stone-900",
  ghost: "border-transparent text-stone-600 hover:text-stone-900",
};
const sizes = { sm: "h-8 px-3.5 text-[14px]", md: "h-10 px-5 text-[15px]", lg: "h-12 px-8 text-[17px]" };

export function Button({ href, variant = "primary", size = "md", arrow, children, className = "", ...rest }:
  { href?: string; variant?: Variant; size?: keyof typeof sizes; arrow?: boolean; children: React.ReactNode; className?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const inner = <>{children}{arrow && <ArrowRight size={16} />}</>;
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function SectionLabel({ icon: Icon, children, color = "#9d17a0" }: { icon: LucideIcon; children: React.ReactNode; color?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 text-[15px] font-medium" style={{ color }}>
      <Icon size={16} strokeWidth={1.75} /> {children}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-10 ${className}`}>{children}</div>;
}

export function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`h-display text-[40px] leading-[1.05] text-stone-900 md:text-[56px] ${className}`}>{children}</h2>;
}

export function Lead({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[17px] leading-[1.6] text-stone-500 md:text-[20px] ${className}`}>{children}</p>;
}

/** Decorative pixel cluster in the brand palette (pure CSS, no product mock-ups). */
export function PixelCluster({ className = "" }: { className?: string }) {
  const cells = ["#f893fa", "#dcbffb", "#e9aa7c", "#9d17a0", "#f1efed", "#dcbffb", "#f893fa", "#e9aa7c", "#330634"];
  return (
    <div aria-hidden className={`grid grid-cols-3 gap-1.5 ${className}`}>
      {cells.map((c, i) => <span key={i} className="block size-5 animate-float" style={{ background: c, animationDelay: `${i * 0.3}s`, opacity: 0.85 }} />)}
    </div>
  );
}

/** Stacked translucent discs, recreating the layered "see the whole document" visual with the brand mark. */
export function DiscStack() {
  return (
    <div aria-hidden className="relative mx-auto h-[360px] w-[320px] md:h-[480px] md:w-[440px]">
      {[2, 1, 0].map((i) => (
        <div key={i} className="absolute left-0 right-0 rounded-[50%] border border-stone-300 bg-stone-50 shadow-[0_18px_30px_-18px_rgba(0,0,0,.25)]"
          style={{ top: `${i * 24}%`, height: "46%", opacity: i === 0 ? 1 : 0.95 - i * 0.1, zIndex: 3 - i }}>
          <div className={`absolute inset-[3%] rounded-[50%] ${i === 0 ? "bg-gradient-to-br from-brand-05/40 via-brand-04/30 to-brand-03/60" : "bg-white/70"}`}>
            {i === 0 && <div className="absolute inset-0 rounded-[50%] opacity-60" style={{ backgroundImage: "linear-gradient(30deg, rgba(157,23,160,.15) 1px, transparent 1px), linear-gradient(150deg, rgba(157,23,160,.15) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />}
            {i === 0 && <span className="h-display absolute inset-0 flex items-center justify-center text-[120px] text-brand-02/70 md:text-[170px] [transform:scaleY(.55)_rotate(-18deg)]">Dd</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
