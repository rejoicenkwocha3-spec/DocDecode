export interface Product {
  slug: string; name: string; short: string; tagline: string; color: string; icon: string;
  uses: { title: string; body: string }[];
  why: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string; ctaBody: string; usesTitle: string; usesSub: string;
}

const enterprise = [
  { title: "Private by default", body: "Every file lives in a private bucket and is only readable by the account that uploaded it." },
  { title: "Row-level isolation", body: "Jobs, results and billing records are protected with database row-level security." },
  { title: "Encrypted in transit", body: "All traffic between your browser, our servers and the model provider uses TLS." },
  { title: "You own your results", body: "Download your output as JSON at any time and delete any job and its file in one click." },
];
export const ENTERPRISE = enterprise;

export const PRODUCTS: Product[] = [
  {
    slug: "parse", name: "Parse", color: "#9d17a0", icon: "scan",
    short: "Read any document the way a person would, with layout, tables and figures intact.",
    tagline: "Turn any document into structured, citation-ready output. Tables, figures and OCR included.",
    usesTitle: "RAG, agents and search start here", usesSub: "Turn any document into structured data your pipeline can use.",
    uses: [
      { title: "Retrieval over company documents", body: "Chunks follow section, table and figure boundaries, so retrieval returns complete ideas instead of cut-off fragments." },
      { title: "Document-aware agents", body: "Give an agent a structured view of an uploaded file, with block types, page numbers and confidence notes." },
      { title: "Tables, spreadsheets and forms", body: "Merged cells, nested headers and multi-page tables are rebuilt and returned as Markdown or JSON." },
      { title: "Scans and photographs", body: "Handwriting, faded scans and photographed pages are read with vision models rather than brittle OCR alone." },
      { title: "Charts and figures", body: "Figures are described in plain language, with the underlying values captured when they can be read." },
      { title: "Knowledge bases and search", body: "Each block carries its page number so search results can point back to the right place in the source." },
    ],
    why: [
      { title: "Layout-aware, not line-by-line", body: "Reading order, columns, headers and footers are understood in context instead of being flattened." },
      { title: "Two outputs, one pass", body: "Get clean Markdown for people and typed blocks for code from the same run." },
      { title: "Built for messy inputs", body: "Skewed scans, mixed languages and dense tables are first-class cases, not edge cases." },
    ],
    steps: [
      { title: "Upload", body: "Drop in a PDF, image or text file from the workspace." },
      { title: "Read", body: "A vision language model reads every page, with layout and formatting in view." },
      { title: "Structure", body: "Content is organised into typed blocks, tables and retrieval-ready chunks." },
      { title: "Export", body: "Copy the Markdown or download the full JSON result." },
    ],
    faqs: [
      { q: "What file types does Parse support?", a: "PDF, PNG, JPEG, WEBP, plain text, Markdown, CSV and HTML files up to 15 MB." },
      { q: "Can Parse handle handwriting and poor scans?", a: "Yes. Pages are read visually, so handwriting, faded print and photographed pages work. Very low-quality inputs can still lose detail, so review critical values." },
      { q: "What is in the response?", a: "A Markdown rendering, a list of typed blocks with page numbers, extracted tables, and retrieval-ready chunks." },
      { q: "How is Parse billed?", a: "One credit per page. PDFs are counted by page; images and short text files count as one." },
    ],
    ctaTitle: "Run Parse on your hardest document", ctaBody: "Create a free account and decode your first file in minutes.",
  },
  {
    slug: "extract", name: "Extract", color: "#c2410c", icon: "braces",
    short: "Pull exactly the fields you define out of any document, with source evidence for each value.",
    tagline: "Pull defined fields and schemas out of documents, with the supporting text for every value.",
    usesTitle: "Extract the data you need", usesSub: "If your workflow ends with writing fields to a database, Extract is the step that gets them there.",
    uses: [
      { title: "Invoice and AP automation", body: "Header fields, taxes and every line item as typed JSON, each with the evidence that backs it." },
      { title: "Contract and clause data", body: "Effective dates, parties, governing law and renewal terms. Define the fields once and handle layout variations." },
      { title: "Financial statements and filings", body: "Totals, holdings and transactions from annual reports, brokerage statements and factsheets." },
      { title: "KYC, claims and onboarding", body: "Identity, employer, address, claim numbers and dates of loss, with evidence for easy audit." },
      { title: "Long lists and ledgers", body: "Bank statements and claim line items returned as arrays you can load straight into a table." },
      { title: "Schemas in plain words", body: "Describe fields in a list, or paste a JSON schema. No templates or bounding boxes needed." },
    ],
    why: [
      { title: "Schema in, typed JSON out", body: "Results follow the field names and types you asked for, every time." },
      { title: "Evidence on every value", body: "Each field returns the snippet and page it was read from, so reviews take seconds." },
      { title: "Missing is explicit", body: "Fields not found come back as null with a note, never as a guess." },
    ],
    steps: [
      { title: "Define fields", body: "List the fields you want, one per line, or paste a JSON schema." },
      { title: "Upload", body: "Add the document. Layout and format do not matter." },
      { title: "Extract", body: "The model locates each value and records where it found it." },
      { title: "Verify", body: "Review values beside their evidence, then export JSON." },
    ],
    faqs: [
      { q: "How is Extract different from Parse?", a: "Parse returns the whole document in structured form. Extract returns only the fields you define, shaped to your schema." },
      { q: "Do I have to provide a schema?", a: "Yes, a list of field names is enough. Add short descriptions for ambiguous fields to improve accuracy." },
      { q: "How do I trace a value back?", a: "Every field returns the page and the supporting text snippet it came from." },
      { q: "How is Extract billed?", a: "One credit per page processed." },
    ],
    ctaTitle: "Define the fields. Get cited values back", ctaBody: "Upload a document and your schema. No setup required.",
  },
  {
    slug: "split", name: "Split", color: "#1d6fd8", icon: "split",
    short: "Break long, multi-document files into logical sections with page ranges.",
    tagline: "Break long, multi-document files into logical units for downstream pipelines.",
    usesTitle: "Get only the pages you need", usesSub: "When a downstream step needs part of a long document, Split finds the right pages first.",
    uses: [
      { title: "Annual reports and filings", body: "Separate the summary, financials and risk factors so each part gets the right schema." },
      { title: "Combined statements", body: "One PDF, many accounts. Split returns one section per account with page ranges." },
      { title: "Patient charts and histories", body: "Group pages by visit or encounter, then process each with its own extraction." },
      { title: "Mailroom and intake batches", body: "Find cover letters, policies and supporting documents inside a single scanned packet." },
      { title: "Long contracts and data rooms", body: "Locate the indemnity clause or fee schedule, then pass those pages onward." },
      { title: "Sections you describe", body: "Name the sections you expect in plain language and Split finds each of them." },
    ],
    why: [
      { title: "Page ranges you can trust", body: "Each section returns start and end pages plus the reason it was matched." },
      { title: "Handles repeats", body: "Sections that appear many times, like one per account, are returned as separate entries." },
      { title: "Pipeline friendly", body: "Output is a clean JSON list you can feed to Extract or Parse." },
    ],
    steps: [
      { title: "Describe sections", body: "List the section types you expect to find." },
      { title: "Upload", body: "Add the long file or combined packet." },
      { title: "Split", body: "Pages are grouped into sections with start and end pages." },
      { title: "Route", body: "Send each range to the right next step." },
    ],
    faqs: [
      { q: "Is Split the same as chunking?", a: "No. Chunking cuts content into retrieval-sized pieces. Split finds meaningful sections and returns page ranges." },
      { q: "What does the output look like?", a: "A list of sections, each with a name, start page, end page and a short rationale." },
      { q: "What if a section is missing?", a: "It is simply omitted, and pages that match nothing are reported as unassigned." },
      { q: "How is Split billed?", a: "One credit per page processed." },
    ],
    ctaTitle: "Try Split on your documents", ctaBody: "Upload a long file and get page ranges back. No setup required.",
  },
  {
    slug: "classify", name: "Classify", color: "#0f766e", icon: "tags",
    short: "Label or route files by document type, with a confidence score for each decision.",
    tagline: "Route or label files by document type before they reach a downstream pipeline, with a confidence for each.",
    usesTitle: "Triage, routing and conditional pipelines", usesSub: "When your pipeline treats document types differently, Classify makes the routing decision.",
    uses: [
      { title: "Triage at upload", body: "Sort IDs, statements, contracts and voided checks into the right queue as soon as they arrive." },
      { title: "Schema routing", body: "Passports get one schema, tax forms another. Classify tells your pipeline which to use." },
      { title: "Conditional processing", body: "Detect handwritten notes versus printed forms and apply the right settings." },
      { title: "Pipeline branching", body: "Decide which tool to run based on a single result at the top of the flow." },
      { title: "Confidence-based review", body: "Auto-route confident results and flag low-confidence ones for a person." },
      { title: "Catch-all detection", body: "Add an Other category for the unexpected and spot ambiguous documents." },
    ],
    why: [
      { title: "No training data", body: "Describe each category in a sentence. No labelled examples required." },
      { title: "Scores, not just labels", body: "Every category gets a confidence so you can set your own thresholds." },
      { title: "Explained decisions", body: "A short reason accompanies the label, which helps when auditing." },
    ],
    steps: [
      { title: "Name categories", body: "List the document types, with an optional description for each." },
      { title: "Upload", body: "Add the file to classify." },
      { title: "Classify", body: "The model scores each category and picks the best fit." },
      { title: "Route", body: "Use the label and confidence to drive what happens next." },
    ],
    faqs: [
      { q: "Do I need labelled training data?", a: "No. Describe your categories and Classify works from the document itself." },
      { q: "What if nothing fits?", a: "Include an Other category, or compare the top confidence scores to spot ambiguity." },
      { q: "What does the response look like?", a: "A chosen label, a confidence from 0 to 1, a reason, and a score for every category." },
      { q: "How is Classify billed?", a: "One credit per page processed." },
    ],
    ctaTitle: "Route documents with confidence", ctaBody: "Create an account and classify your first file in minutes.",
  },
  {
    slug: "fill", name: "Fill", color: "#0e7490", icon: "pen",
    short: "Complete forms and templates from natural-language instructions and supplied data.",
    tagline: "Detect the fields in a form or template and fill them from data or plain-language instructions.",
    usesTitle: "Tax forms, claims, contracts, reports", usesSub: "When your workflow has to produce a finished document, Fill is the last step.",
    uses: [
      { title: "Tax and onboarding forms", body: "Fill standard forms from extracted values without mapping field IDs by hand." },
      { title: "Insurance applications and claims", body: "Populate applications and claim packets from policy data, including checkboxes." },
      { title: "Legal and financial contracts", body: "Insert counterparty details, monetary terms and effective dates into templates." },
      { title: "Reports and proposals", body: "Merge extracted values into a draft with each change clearly listed." },
      { title: "Scanned forms", body: "Fields are detected visually, so scans without form layers still work." },
      { title: "Instructions in plain words", body: "Say \"name is Ada Obi, tick the second box\" instead of mapping IDs." },
    ],
    why: [
      { title: "No templates to build", body: "Fields are detected from the page itself, whatever the layout." },
      { title: "Every change is listed", body: "Each filled field is returned with its label, value and a confidence." },
      { title: "Unfilled stays visible", body: "Fields without data are flagged so nothing is silently skipped." },
    ],
    steps: [
      { title: "Upload the form", body: "Add a form, template or scanned page." },
      { title: "Give instructions", body: "Paste values or describe them in plain language." },
      { title: "Fill", body: "Fields are detected and completed, with unfilled ones flagged." },
      { title: "Review", body: "Check the field list and copy or download the completed output." },
    ],
    faqs: [
      { q: "What does Fill return?", a: "A list of detected fields with their filled values, a list of unfilled fields, and a plain-text rendering of the completed document." },
      { q: "Does it write back into the PDF?", a: "Not yet. Fill returns the completed field values and text, which you can apply to your own template." },
      { q: "Do I write field IDs?", a: "No. Use natural language or a simple list of label: value pairs." },
      { q: "How is Fill billed?", a: "One credit per page processed." },
    ],
    ctaTitle: "Describe the values. Get the filled form back", ctaBody: "Upload a form and your data. No setup required.",
  },
  {
    slug: "studio", name: "Studio", color: "#4d7c0f", icon: "layout",
    short: "The no-code workspace where your team runs every tool and keeps a history of results.",
    tagline: "A single workspace to run Parse, Extract, Split, Classify and Fill on real files, with every result saved.",
    usesTitle: "Workflows that move faster in a workspace", usesSub: "Common jobs where Studio is quicker than writing code.",
    uses: [
      { title: "Prototype a workflow", body: "Try a schema against real files and see output instantly before you build anything." },
      { title: "Let domain experts iterate", body: "Operations and analysts can adjust fields and categories directly, without engineering." },
      { title: "QA your output", body: "Inspect blocks, tables and evidence beside the source text." },
      { title: "Keep a history", body: "Every run is saved with its settings and result so you can revisit and compare." },
      { title: "Track usage", body: "See credits used and remaining on the dashboard at a glance." },
      { title: "Export anywhere", body: "Copy or download JSON from any saved job." },
    ],
    why: [
      { title: "No code required", body: "Everything runs in the browser from the dashboard." },
      { title: "Every run is saved", body: "Open any past job and see exactly what was asked and returned." },
      { title: "One place for billing", body: "Plan, credits and upgrades live beside your work." },
    ],
    steps: [
      { title: "Choose a tool", body: "Pick Parse, Extract, Split, Classify or Fill." },
      { title: "Add a file", body: "Upload and set your options." },
      { title: "Review results", body: "Read output beside the source details." },
      { title: "Reuse", body: "Open the job history to compare and re-export." },
    ],
    faqs: [
      { q: "Do I need to write code?", a: "No. Studio is a visual workspace." },
      { q: "Is Studio free?", a: "Every account starts with 50 free page credits. Paid plans add more credits each month." },
      { q: "Can my team share a workspace?", a: "Accounts are individual today. Shared workspaces are not available yet." },
      { q: "Is there an API?", a: "Not yet. The workspace is the way to use DocDecode today." },
    ],
    ctaTitle: "Try Studio on your own documents", ctaBody: "Create a free account and open your workspace.",
  },
];
export const productBySlug = (s: string) => PRODUCTS.find((p) => p.slug === s);

export interface Industry {
  slug: string; name: string; headline: string; lead: string;
  problems: { title: string; body: string }[];
  capabilities: { title: string; body: string }[];
  cases: { title: string; body: string }[];
}
export const INDUSTRIES: Industry[] = [
  { slug: "finance", name: "Finance", headline: "Unlock financial insights faster.",
    lead: "Turn long filings, brokerage statements and multi-table spreadsheets into structured data you can check.",
    problems: [
      { title: "Charts and tables together", body: "Research PDFs mix dense text with charts, footnotes and tables where key figures hide." },
      { title: "Complex spreadsheets", body: "Models contain clustered tables and multiple tabs that are hard to interpret automatically." },
      { title: "Strict accountability", body: "Numbers must trace back to the source for review and audit." },
      { title: "Length and density", body: "Reports run to hundreds of pages, each packed with context that has to survive." },
    ],
    capabilities: [
      { title: "Table and chart reading", body: "Multi-level tables and charts are read in full, not flattened." },
      { title: "Cited numbers", body: "Extract returns the page and snippet behind every value." },
      { title: "Scans and statements", body: "Scanned statements and mixed formats are read visually." },
      { title: "Many languages", body: "Mixed-language reports are handled by the underlying vision models." },
      { title: "One workflow", body: "PDFs, images and text all go through the same tools." },
      { title: "Retrieval-ready chunks", body: "Parse returns chunks suited to financial search and RAG." },
    ],
    cases: [
      { title: "Market research intake", body: "Parse research, filings and articles for faster analysis." },
      { title: "Statement processing", body: "Extract holdings and transactions into your own tables." },
      { title: "Filing review", body: "Split a long report into sections and process each with its own schema." },
    ] },
  { slug: "healthcare", name: "Healthcare", headline: "Bring order to clinical paperwork.",
    lead: "Read referrals, charts and intake forms, then pull out the structured details your team needs.",
    problems: [
      { title: "Mixed handwriting and print", body: "Faxes and forms combine typed fields with handwritten notes." },
      { title: "Long patient files", body: "Charts span many visits that need to be separated before use." },
      { title: "Sensitive data", body: "Handling patient information demands care and the right agreements." },
      { title: "Inconsistent formats", body: "Every provider formats the same information differently." },
    ],
    capabilities: [
      { title: "Visual reading", body: "Faxes and photographed pages are read with vision models." },
      { title: "Encounter splitting", body: "Divide long charts by visit or date." },
      { title: "Intake extraction", body: "Pull demographics and history into typed fields." },
      { title: "Referral triage", body: "Classify incoming documents and route them to the right queue." },
      { title: "Evidence for values", body: "Each extracted value shows where it came from." },
      { title: "Form completion", body: "Fill forms from structured patient data." },
    ],
    cases: [
      { title: "Referral processing", body: "Classify and extract referrals as they arrive." },
      { title: "Chart abstraction", body: "Split and extract across a patient history." },
      { title: "Prior authorisation packets", body: "Fill forms with details pulled from records." },
    ] },
  { slug: "insurance", name: "Insurance", headline: "Move claims and policies faster.",
    lead: "Process applications, claim packets and policy documents without manual rekeying.",
    problems: [
      { title: "Bundled packets", body: "Claims arrive as one large PDF with many document types inside." },
      { title: "Form variety", body: "Applications and loss runs come in countless layouts." },
      { title: "Checkbox-heavy forms", body: "Forms rely on checkboxes and small print that simple OCR misses." },
      { title: "Audit pressure", body: "Decisions need evidence that reviewers can verify quickly." },
    ],
    capabilities: [
      { title: "Packet splitting", body: "Separate cover letters, policies and supporting documents." },
      { title: "Claim extraction", body: "Claim numbers, dates of loss and amounts as typed JSON." },
      { title: "Document triage", body: "Label every document and route it automatically." },
      { title: "Application fill", body: "Populate applications and renewals from policy data." },
      { title: "Table reading", body: "Loss runs and schedules are rebuilt as clean tables." },
      { title: "Cited results", body: "Evidence beside every value speeds up review." },
    ],
    cases: [
      { title: "First notice of loss", body: "Extract the essentials from incoming claim documents." },
      { title: "Submission intake", body: "Classify, split and extract broker submissions." },
      { title: "Renewal forms", body: "Fill renewal paperwork from existing policy data." },
    ] },
  { slug: "legal", name: "Legal", headline: "Read contracts at the speed of review.",
    lead: "Find clauses, extract key terms and prepare documents with evidence you can verify.",
    problems: [
      { title: "Long agreements", body: "Contracts and data rooms run to hundreds of pages." },
      { title: "Clause variation", body: "The same concept is written many different ways." },
      { title: "Precision matters", body: "A missed date or party can change the outcome." },
      { title: "Repetitive drafting", body: "Standard documents need the same details inserted again and again." },
    ],
    capabilities: [
      { title: "Clause location", body: "Split finds the indemnity or fee section by description." },
      { title: "Term extraction", body: "Parties, dates and renewal terms with evidence." },
      { title: "Document triage", body: "Sort a data room by agreement type." },
      { title: "Template filling", body: "Insert terms into standard documents." },
      { title: "Full-text parsing", body: "Clean Markdown output for review and search." },
      { title: "Evidence snippets", body: "Every value shows the text it came from." },
    ],
    cases: [
      { title: "Due diligence", body: "Classify and extract across a data room." },
      { title: "Contract abstraction", body: "Pull key terms into a consistent summary." },
      { title: "Document assembly", body: "Fill NDAs and service agreements from deal data." },
    ] },
  { slug: "government", name: "Government", headline: "Make public records usable.",
    lead: "Convert forms, filings and archives into searchable, structured data.",
    problems: [
      { title: "Legacy scans", body: "Decades of records exist only as scanned images." },
      { title: "Form-heavy workflows", body: "Applications and permits depend on structured forms." },
      { title: "Volume spikes", body: "Submissions arrive in bursts that overwhelm manual review." },
      { title: "Accessibility needs", body: "Records must be searchable and readable by everyone." },
    ],
    capabilities: [
      { title: "Scan reading", body: "Vision models read faded and skewed scans." },
      { title: "Form extraction", body: "Pull applicant details into structured fields." },
      { title: "Routing", body: "Classify submissions and direct them to the right team." },
      { title: "Packet splitting", body: "Separate bundled submissions into their parts." },
      { title: "Searchable text", body: "Markdown output makes archives searchable." },
      { title: "Form completion", body: "Fill standard forms from existing records." },
    ],
    cases: [
      { title: "Records digitisation", body: "Parse archives into searchable text." },
      { title: "Permit intake", body: "Extract and route permit applications." },
      { title: "Public filings", body: "Structure filings for analysis and reporting." },
    ] },
  { slug: "construction", name: "Construction", headline: "Tame project paperwork.",
    lead: "Read drawings notes, submittals and change orders, then pull the details into your systems.",
    problems: [
      { title: "Document sprawl", body: "Projects generate submittals, RFIs and change orders in many formats." },
      { title: "Dense tables", body: "Schedules and bills of quantities are table-heavy." },
      { title: "Field photos and scans", body: "Site paperwork is often photographed on a phone." },
      { title: "Version confusion", body: "Teams need to know what changed and where." },
    ],
    capabilities: [
      { title: "Table reading", body: "Schedules and quantities rebuilt as structured tables." },
      { title: "Photo-friendly OCR", body: "Phone photos of paperwork are read visually." },
      { title: "Submittal triage", body: "Classify each incoming document by type." },
      { title: "Field extraction", body: "Pull amounts, dates and references into JSON." },
      { title: "Packet splitting", body: "Separate combined documents into sections." },
      { title: "Form filling", body: "Complete standard forms from project data." },
    ],
    cases: [
      { title: "Change order tracking", body: "Extract amounts and references from change orders." },
      { title: "Submittal intake", body: "Classify and route incoming submittals." },
      { title: "Closeout packages", body: "Split and organise closeout documents." },
    ] },
  { slug: "logistics-supply-chain", name: "Logistics & Supply Chain", headline: "Keep freight moving, not paperwork.",
    lead: "Capture the data inside bills of lading, invoices and customs forms without rekeying.",
    problems: [
      { title: "Format chaos", body: "Every carrier and supplier uses a different layout." },
      { title: "Multilingual paperwork", body: "Shipments cross borders and languages." },
      { title: "Tight turnarounds", body: "Delays at the dock cost money." },
      { title: "Line-item detail", body: "Invoices and packing lists carry long item tables." },
    ],
    capabilities: [
      { title: "Layout-agnostic extraction", body: "Define fields once and handle new layouts." },
      { title: "Line item tables", body: "Long item lists returned as arrays." },
      { title: "Document triage", body: "Sort bills of lading, invoices and customs forms automatically." },
      { title: "Language coverage", body: "Mixed-language documents are supported by the vision models." },
      { title: "Packet splitting", body: "Break a combined shipment packet into its documents." },
      { title: "Form completion", body: "Fill customs and shipping forms from shipment data." },
    ],
    cases: [
      { title: "Invoice capture", body: "Extract totals and line items for accounts payable." },
      { title: "Shipment documents", body: "Classify and extract bills of lading." },
      { title: "Customs preparation", body: "Fill declarations from extracted shipment details." },
    ] },
];
export const industryBySlug = (s: string) => INDUSTRIES.find((i) => i.slug === s);

export const HOME_FAQS = [
  { q: "Can I try DocDecode for free?", a: "Yes. Every new account includes 50 page credits so you can run all five tools on your own documents. No card is needed." },
  { q: "Who is eligible for the free credits?", a: "Anyone who creates an account. Credits are granted once, when you sign up." },
  { q: "Can DocDecode read handwriting or non-English documents?", a: "Yes. Documents are read with vision language models, which handle handwriting and many languages. Accuracy depends on scan quality, so review critical values." },
  { q: "Is my data private?", a: "Files are stored in a private bucket and are only accessible to the account that uploaded them. You can delete any job and its file at any time." },
  { q: "Which file types are supported?", a: "PDF, PNG, JPEG, WEBP, plain text, Markdown, CSV and HTML, up to 15 MB each." },
  { q: "I have a question that is not answered here. Who can I talk to?", a: "Send a message from the contact page and we will reply by email." },
];

export const NAV = {
  product: PRODUCTS.map((p) => ({ href: `/${p.slug}`, label: p.name, desc: p.short })),
  industries: INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, label: i.name })),
  resources: [
    { href: "/docs", label: "Documentation" },
    { href: "/guides", label: "Guides" },
    { href: "/security", label: "Security" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
};
