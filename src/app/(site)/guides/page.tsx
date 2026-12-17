import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/Page";
export const metadata: Metadata = { title: "Guides" };
export default function Guides() {
  return (<>
    <PageHero eyebrow="Guides" title="Practical how-tos." lead="Short recipes for common document workflows." />
    <Prose>
      <h2>Extract an invoice into clean JSON</h2>
      <p>Open Extract and list the fields you need: <code>invoice_number</code>, <code>invoice_date</code>, <code>vendor_name</code>, <code>total</code> and <code>line_items: array of description, quantity, unit_price</code>. Upload the invoice. Check each value beside its evidence before you export.</p>
      <h2>Separate a combined statement</h2>
      <p>Open Split and describe one section per account, such as <code>Account statement</code>. Each returned section has a start and end page you can feed into Extract.</p>
      <h2>Route incoming documents</h2>
      <p>Open Classify with categories like <code>Invoice</code>, <code>Contract</code>, <code>ID document</code> and <code>Other</code>. Use the confidence score to auto-route high-confidence files and queue the rest for review.</p>
      <h2>Prepare documents for retrieval</h2>
      <p>Use Parse and take the <code>chunks</code> array. Chunks follow sections and tables, so each one is a complete unit for your index.</p>
      <h2>Complete a form from known data</h2>
      <p>Open Fill, upload the form, and paste <code>label: value</code> lines. Review the unfilled list before using the output.</p>
    </Prose></>);
}
