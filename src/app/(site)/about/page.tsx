import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/Page";
import { Button, Container } from "@/components/ui";
export const metadata: Metadata = { title: "About" };
export default function About() {
  return (<>
    <PageHero eyebrow="About DocDecode" title="Documents hold the data that matters." lead="We build tools that read documents the way a careful person would, and return results you can check." />
    <Prose>
      <h2>Our mission</h2>
      <p>Most important information still lives inside PDFs, scans and forms. Getting it out usually means rekeying, brittle templates or results nobody can verify. DocDecode exists to change that.</p>
      <h2>What we believe</h2>
      <ul>
        <li><strong>Verifiable beats impressive.</strong> Every extracted value should show where it came from.</li>
        <li><strong>Layout is meaning.</strong> Tables, columns and figures carry information that plain text loses.</li>
        <li><strong>Privacy is a default.</strong> Your files belong to you and stay isolated to your account.</li>
        <li><strong>One workflow.</strong> Parsing, extracting, splitting, classifying and filling should live in one place.</li>
      </ul>
      <h2>Get in touch</h2>
      <p>Questions, feedback or a document type you want us to handle better? <a href="/contact">Send us a message</a>.</p>
    </Prose>
    <section className="border-t border-stone-200 py-16 text-center"><Container><Button href="/signup" size="lg" arrow>Get started</Button></Container></section>
  </>);
}
