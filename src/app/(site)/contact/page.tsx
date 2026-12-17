import type { Metadata } from "next";
import { PageHero } from "@/components/Page";
import { Container } from "@/components/ui";
import ContactForm from "./ContactForm";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (<><PageHero eyebrow="Contact" title="Talk to the team." lead="Questions, feedback or a custom need? Send us a note." />
    <section className="py-16"><Container className="max-w-[760px]"><ContactForm /></Container></section></>);
}
