// Server-only Gemini REST client. The API key never reaches the browser.
const BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export class GeminiError extends Error {
  constructor(message: string, public status = 500) { super(message); }
}

export async function generateJson(opts: { system: string; prompt: string; file?: { mime: string; data: Buffer } }): Promise<unknown> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new GeminiError("AI processing is not configured: GEMINI_API_KEY is missing on the server.", 503);
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const parts: unknown[] = [];
  if (opts.file) parts.push({ inline_data: { mime_type: opts.file.mime, data: opts.file.data.toString("base64") } });
  parts.push({ text: opts.prompt });

  const res = await fetch(`${BASE}/${model}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: opts.system }] },
      contents: [{ role: "user", parts }],
      generationConfig: { responseMimeType: "application/json", temperature: 0, maxOutputTokens: 32768 },
    }),
    signal: AbortSignal.timeout(110_000),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new GeminiError(`The AI provider returned an error (${res.status}). ${body.slice(0, 200)}`, res.status === 429 ? 429 : 502);
  }
  const json = await res.json();
  const text: string | undefined = json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("");
  if (!text) throw new GeminiError("The AI provider returned no content for this document.", 502);
  try { return JSON.parse(text); }
  catch { throw new GeminiError("The AI response was not valid JSON. Please retry.", 502); }
}
