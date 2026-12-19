import "server-only";
import type { ZodType } from "zod";

export class AiNotConfigured extends Error { constructor() { super("AI is not configured. Add GEMINI_API_KEY to the server environment."); } }
export const aiConfigured = () => !!process.env.GEMINI_API_KEY;

type Part = { text: string } | { inlineData: { mimeType: string; data: string } };
/** Calls Gemini with a JSON response schema, then validates the result with zod. Throws on any invalid output. */
export async function geminiJSON<T>(opts: { system: string; parts: Part[]; schema: Record<string, unknown>; validate: ZodType<T> }): Promise<T> {
  const key = process.env.GEMINI_API_KEY; if (!key) throw new AiNotConfigured();
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: opts.system }] },
      contents: [{ role: "user", parts: opts.parts }],
      generationConfig: { responseMimeType: "application/json", responseSchema: opts.schema, temperature: 0.1 },
    }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) { const t = await res.text().catch(() => ""); throw new Error(`AI request failed (${res.status}). ${t.slice(0, 200)}`); }
  const j = await res.json();
  const text = j?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("The AI returned an empty response.");
  let data: unknown; try { data = JSON.parse(text); } catch { throw new Error("The AI returned malformed JSON."); }
  const parsed = opts.validate.safeParse(data);
  if (!parsed.success) throw new Error("The AI response did not match the expected format.");
  return parsed.data;
}
