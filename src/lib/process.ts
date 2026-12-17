import { z } from "zod";

export const OPERATIONS = ["parse", "extract", "split", "classify", "fill"] as const;
export type Operation = (typeof OPERATIONS)[number];

export const MAX_BYTES = 15 * 1024 * 1024;
export const ACCEPTED: Record<string, string> = {
  pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp",
  txt: "text/plain", md: "text/plain", csv: "text/plain", html: "text/html", htm: "text/html",
};
export const ACCEPT_ATTR = ".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.csv,.html,.htm";

export const extOf = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";
export const isTextMime = (m: string) => m.startsWith("text/");

export function countPages(buf: Buffer, mime: string): number {
  if (mime === "application/pdf") {
    const n = (buf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
    return Math.max(1, n);
  }
  if (isTextMime(mime)) return Math.max(1, Math.ceil(buf.length / 3000));
  return 1;
}

const SYS = `You are a precise document-processing engine. Read the supplied document carefully, including tables, figures, handwriting and layout.
Return ONLY valid JSON that follows the requested shape. Never invent values: if something is not in the document use null.
Page numbers are 1-based. Quote evidence verbatim from the document, keeping it under 200 characters.`;

export function buildPrompt(op: Operation, params: Record<string, string>): { system: string; prompt: string } {
  switch (op) {
    case "parse":
      return { system: SYS, prompt: `Parse this document in full. Return JSON:
{"title": string|null, "language": string, "page_count": number,
 "markdown": string  /* the entire document as clean Markdown with tables as Markdown tables, in reading order */,
 "blocks": [{"type": "heading"|"paragraph"|"table"|"list"|"figure"|"header"|"footer"|"form_field"|"other", "page": number, "content": string}],
 "tables": [{"page": number, "caption": string|null, "headers": string[], "rows": string[][]}],
 "chunks": [{"page_start": number, "page_end": number, "text": string}] /* retrieval-ready chunks split at section, table and figure boundaries */}` };
    case "extract":
      return { system: SYS, prompt: `Extract the following fields from the document.
FIELDS (one per line as "name" or "name: description", or a JSON schema):
${params.schema}

Return JSON:
{"data": {<each requested field name>: value matching its natural type; use arrays of objects for list fields; null if absent},
 "fields": [{"name": string, "value": any, "page": number|null, "evidence": string|null, "confidence": number /* 0 to 1 */}],
 "notes": string|null}` };
    case "split":
      return { system: SYS, prompt: `Split this document into logical sections. Expected section types (one per line, "name" or "name: description"):
${params.sections}

If a section type repeats (for example one per account), return one entry per occurrence.
Return JSON:
{"page_count": number,
 "sections": [{"name": string, "start_page": number, "end_page": number, "reason": string}],
 "unassigned_pages": number[]}` };
    case "classify":
      return { system: SYS, prompt: `Classify this document into exactly one of these categories (one per line, "name" or "name: description"):
${params.categories}

Return JSON:
{"label": string /* one of the category names */, "confidence": number /* 0 to 1 */, "reason": string,
 "scores": [{"category": string, "confidence": number}] /* every category */}` };
    case "fill":
      return { system: SYS, prompt: `This document is a form or template. Detect every fillable field (blanks, table cells, checkboxes, dropdowns) and fill them using the supplied data or instructions. Do not invent data: leave fields without matching data unfilled.
DATA / INSTRUCTIONS:
${params.instructions}

Return JSON:
{"fields": [{"label": string, "page": number|null, "type": "text"|"checkbox"|"date"|"number"|"other", "value": string|boolean|null, "filled": boolean, "confidence": number}],
 "unfilled": string[],
 "filled_text": string /* the document rendered as plain text with the filled values in place */}` };
  }
}

export const paramSchema = z.object({
  operation: z.enum(OPERATIONS),
  schema: z.string().max(8000).optional(),
  sections: z.string().max(4000).optional(),
  categories: z.string().max(4000).optional(),
  instructions: z.string().max(8000).optional(),
});

export function validateParams(op: Operation, p: z.infer<typeof paramSchema>): { ok: true; params: Record<string, string> } | { ok: false; error: string } {
  const need: Record<string, [keyof typeof p, string] | undefined> = {
    extract: ["schema", "Add at least one field to extract."], split: ["sections", "Describe at least one section."],
    classify: ["categories", "Add at least two categories."], fill: ["instructions", "Provide the values to fill in."],
  };
  const n = need[op];
  if (n && !String(p[n[0]] ?? "").trim()) return { ok: false, error: n[1] };
  if (op === "classify" && String(p.categories).split("\n").filter((l) => l.trim()).length < 2) return { ok: false, error: "Add at least two categories." };
  return { ok: true, params: { schema: p.schema ?? "", sections: p.sections ?? "", categories: p.categories ?? "", instructions: p.instructions ?? "" } };
}
