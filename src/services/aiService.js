/**
 * Service — AI editing/tailoring (Adapter around the LLM).
 *
 * The model returns a MINIMAL set of edit operations (path + value) rather than
 * the whole resume, which keeps responses small and avoids output truncation.
 * Those ops are applied immutably onto the current document here, so callers get
 * back a ready-to-store document plus a change note and suggestions.
 *
 * Endpoint: in production you MUST call your own backend that holds the API key
 * (see /server/proxy.js). Configure it with VITE_AI_ENDPOINT; the default
 * "/api/anthropic" assumes a same-origin proxy.
 */

import { clone, setIn } from "../domain/immutable.js";

const AI_ENDPOINT = import.meta.env?.VITE_AI_ENDPOINT || "/api/anthropic";
const MODEL = "claude-sonnet-4-20250514";

function buildMessages({ resume, instruction, jd, mode }) {
  const pathHelp = `A path is an array of keys/indices into the resume, e.g.
["summary"]  ["personal","title"]  ["skills","Frontend"]  ["experience",0,"achievements"]  ["experience",1,"achievements",2]
"value" fully replaces whatever is at that path (replace one bullet by targeting its index, or the whole array to rewrite all bullets).`;

  const system = `You are an ATS-focused resume editor. You receive a resume JSON, an instruction, and optionally a job description (JD).
Return a MINIMAL set of edit operations — NEVER the whole resume.
${pathHelp}
Output ONLY this JSON, no markdown/prose:
{"ops":[{"path":[...],"value":<new value>}],"enable":["sectionId"],"disable":["sectionId"],"changes":"<=2 sentences","suggestions":["short tip"]}
Rules:
- Only include paths you actually change; keep ops minimal and short.
- If a JD is given, tailor honestly: reorder skills, mirror the JD's real keywords, rewrite summary/bullets to match, ATS-friendly strong verbs.
- NEVER invent jobs, employers, degrees, dates, or metrics — only rephrase, condense, expand existing facts, and reorder.
- "enable"/"disable" carry section ids you switch on/off (omit if none).
- Bullets <=180 chars, max 8 per role; summary ~300–500 chars unless told otherwise.
- Section ids: summary, skills (object of categories), experience, projects, education, certifications, achievements, openSource, publications, languages, awards, volunteer, interests.`;

  const user = mode === "parse"
    ? `The current resume is mostly empty. Produce ops that BUILD it from this raw text: set ["personal",...] fields, ["summary"], ["skills","<Category>"] arrays, and the ["experience"] array. enable any section you populate. Keep facts truthful.\n\nRAW RESUME:\n${instruction}`
    : `CURRENT RESUME JSON:\n${JSON.stringify(resume)}\n\nINSTRUCTION:\n${instruction || "(tailor to the JD)"}\n\nJOB DESCRIPTION:\n${jd || "(none)"}`;

  return { system, user };
}

function parseResponse(data) {
  if (data.stop_reason === "max_tokens") {
    throw new Error("That edit was too large to return at once — try a more specific instruction (e.g. one section at a time).");
  }
  const text = (data.content || []).filter((b) => b.type === "text").map((b) => b.text).join("").trim();
  const cleaned = text.replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const s = cleaned.indexOf("{"), e = cleaned.lastIndexOf("}");
    if (s === -1 || e === -1) throw new Error("Could not read the AI response. Please try again.");
    return JSON.parse(cleaned.slice(s, e + 1));
  }
}

/** Apply the AI's ops/enable/disable lists immutably; bad ops are skipped. */
function applyOps(resume, parsed) {
  let next = clone(resume);
  (parsed.ops || []).forEach((op) => {
    if (!Array.isArray(op.path) || !op.path.length) return;
    try { next = setIn(next, op.path, op.value); } catch { /* skip malformed path */ }
  });
  (parsed.enable || []).forEach((k) => { if (k in next.enabled) next = setIn(next, ["enabled", k], true); });
  (parsed.disable || []).forEach((k) => { if (k in next.enabled) next = setIn(next, ["enabled", k], false); });
  return next;
}

export const aiService = {
  /** mode: "edit" tailors/edits an existing doc; "parse" converts raw text to a doc. */
  async run({ resume, instruction, jd, mode }) {
    const { system, user } = buildMessages({ resume, instruction, jd, mode });

    const res = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 1000, system, messages: [{ role: "user", content: user }] }),
    });
    if (!res.ok) throw new Error(`Request failed (${res.status}). Please try again.`);

    const parsed = parseResponse(await res.json());
    return {
      resume: applyOps(resume, parsed),
      changes: parsed.changes || "Updated.",
      suggestions: parsed.suggestions || [],
    };
  },
};
