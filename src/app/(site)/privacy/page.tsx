import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/Page";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return (<>
    <PageHero title="Privacy Policy" lead="How DocDecode handles your information." />
    <Prose>
      <p><em>This is a starter policy. Have it reviewed by counsel before launch.</em></p>
      <h2>Information we collect</h2>
      <ul><li>Account details: email address, name and company.</li><li>Documents you upload and the results generated from them.</li><li>Usage data, such as credits used, and messages you send us.</li></ul>
      <h2>How we use it</h2>
      <p>To provide the service, process your documents, manage billing and respond to you. Documents are sent to Google&apos;s Gemini API for processing.</p>
      <h2>Retention and deletion</h2>
      <p>Files and results are kept until you delete them. You can delete any job and its file from your history.</p>
      <h2>Third parties</h2>
      <p>Supabase (authentication, database and storage), Stripe (payments) and Google (AI processing).</p>
      <h2>Contact</h2>
      <p>Use the <a href="/contact">contact page</a> for any privacy request.</p>
    </Prose></>);
}
