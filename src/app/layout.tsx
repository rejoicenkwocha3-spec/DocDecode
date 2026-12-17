import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "DocDecode: Turn documents into data", template: "%s | DocDecode" },
  description: "DocDecode is the document intelligence platform that parses, extracts, splits, classifies and fills documents with citation-ready, structured output.",
  openGraph: { title: "DocDecode", description: "Turn documents into data.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
