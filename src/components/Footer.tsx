import Link from "next/link";
import Image from "next/image";
import Newsletter from "./Newsletter";
import { PRODUCTS, INDUSTRIES } from "@/lib/content";

const col = "mb-4 text-[13px] font-semibold uppercase tracking-wider text-brand-03";
const lnk = "block py-1 text-[15px] text-white/70 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-brand-01 text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/logo-sm.png" alt="" width={36} height={40} className="h-9 w-auto brightness-125" />
              <span className="text-[24px] font-bold tracking-tight">DocDecode</span>
            </div>
            <p className="mt-5 max-w-[420px] text-[16px] leading-[1.6] text-white/60">DocDecode is the document intelligence platform that turns PDFs, scans and forms into structured, verifiable data.</p>
            <div className="mt-8">
              <h2 className="mb-3 text-[16px] font-medium">Subscribe to our newsletter</h2>
              <Newsletter />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className={col}>Company</h3>
              <Link className={lnk} href="/pricing">Pricing</Link>
              <Link className={lnk} href="/about">About</Link>
              <Link className={lnk} href="/security">Security</Link>
              <Link className={lnk} href="/contact">Contact</Link>
            </div>
            <div>
              <h3 className={col}>Resources</h3>
              <Link className={lnk} href="/docs">Documentation</Link>
              <Link className={lnk} href="/guides">Guides</Link>
              <Link className={lnk} href="/login">Sign in</Link>
              <Link className={lnk} href="/signup">Get started</Link>
            </div>
            <div>
              <h3 className={col}>Product</h3>
              {PRODUCTS.map((p) => <Link key={p.slug} className={lnk} href={`/${p.slug}`}>{p.name}</Link>)}
            </div>
            <div>
              <h3 className={col}>Industries</h3>
              <Link className={lnk} href="/industries">All industries</Link>
              {INDUSTRIES.map((i) => <Link key={i.slug} className={lnk} href={`/industries/${i.slug}`}>{i.name.split(" & ")[0]}</Link>)}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[14px] text-white/50 md:flex-row">
          <p>DocDecode © {new Date().getFullYear()}</p>
          <div className="flex gap-6"><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/terms" className="hover:text-white">Terms</Link></div>
        </div>
      </div>
    </footer>
  );
}
