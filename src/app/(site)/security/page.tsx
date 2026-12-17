import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/Page";
export const metadata: Metadata = { title: "Security" };
export default function Security() {
  return (<>
    <PageHero eyebrow="Security" title="Your documents stay yours." lead="A plain description of how DocDecode protects the data you upload." />
    <Prose>
      <h2>Storage and access</h2>
      <ul>
        <li>Uploaded files are stored in a private bucket. Access policies allow an account to read only the files in its own folder.</li>
        <li>Jobs, results, profiles and subscription records are protected by database row-level security.</li>
        <li>You can delete any job, and its stored file, from your history at any time.</li>
      </ul>
      <h2>In transit</h2>
      <p>Connections between your browser, our servers, our database and the model provider use TLS.</p>
      <h2>AI processing</h2>
      <p>Documents are sent to Google&apos;s Gemini API for processing. We do not use your documents to train our own models. Please review the provider&apos;s data terms for your own compliance needs.</p>
      <h2>Payments</h2>
      <p>Payments are handled by Stripe. We never see or store card numbers. Plans are activated only after Stripe confirms payment to our server with a signed webhook.</p>
      <h2>Certifications</h2>
      <p>DocDecode does not currently hold SOC 2 or HIPAA certifications. If you handle regulated data, please <a href="/contact">contact us</a> before uploading it.</p>
      <h2>Report an issue</h2>
      <p>If you believe you have found a vulnerability, please tell us through the <a href="/contact">contact page</a>.</p>
    </Prose></>);
}
