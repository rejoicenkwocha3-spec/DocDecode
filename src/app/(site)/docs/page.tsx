import type { Metadata } from "next";
import { PageHero, Prose } from "@/components/Page";
export const metadata: Metadata = { title: "Documentation" };
export default function Docs() {
  return (<>
    <PageHero eyebrow="Documentation" title="Using DocDecode." lead="Everything you need to run each tool and read its output." />
    <Prose>
      <h2>Getting started</h2>
      <ul><li>Create an account. You receive 50 page credits.</li><li>Open the dashboard and pick a tool.</li><li>Upload a file (PDF, PNG, JPEG, WEBP, TXT, MD, CSV or HTML, up to 15 MB).</li><li>Review the result, then copy or download the JSON.</li></ul>
      <h2>Credits</h2>
      <p>Each tool uses 1 credit per page. PDFs are counted by page; images count as one page; text files count one page per roughly 3,000 characters.</p>
      <h2 id="parse">Parse</h2>
      <p>Returns <code>markdown</code>, a list of <code>blocks</code> (type, page, content), <code>tables</code>, and retrieval-ready <code>chunks</code>.</p>
      <h2 id="extract">Extract</h2>
      <p>Provide one field per line, optionally as <code>name: description</code>, or paste a JSON schema. Returns <code>data</code> plus a <code>fields</code> list with <code>value</code>, <code>page</code>, <code>evidence</code> and <code>confidence</code>. Missing values are <code>null</code>.</p>
      <h2 id="split">Split</h2>
      <p>Describe the sections you expect. Returns <code>sections</code> with <code>name</code>, <code>start_page</code>, <code>end_page</code> and <code>reason</code>, plus <code>unassigned_pages</code>.</p>
      <h2 id="classify">Classify</h2>
      <p>List categories, one per line, optionally as <code>name: description</code>. Returns the chosen <code>label</code>, a <code>confidence</code> from 0 to 1, a <code>reason</code> and <code>scores</code> for every category.</p>
      <h2 id="fill">Fill</h2>
      <p>Provide values as <code>label: value</code> lines or natural language. Returns detected <code>fields</code>, <code>unfilled</code> labels and a <code>filled_text</code> rendering.</p>
      <h2>Limits</h2>
      <p>Files are limited to 15 MB. Results come from an AI model and should be reviewed for critical values. There is no public API yet.</p>
    </Prose></>);
}
