/**
 * Domain — local ATS/resume scoring heuristic.
 * Pure: given a document (and optional job description) returns a breakdown and
 * total out of 100, plus any JD keywords the resume is missing.
 */

import { has } from "./immutable.js";

const STOP = new Set(
  "a an the and or to of in for with on at by from as is are be we our you your role team work years year experience strong good using used will across into".split(" ")
);

const tokenize = (t) => (t || "").toLowerCase().match(/[a-z][a-z+.#]{1,}/g) || [];

function resumeText(r) {
  const parts = [r.personal.title, r.summary];
  r.experience.forEach((e) => parts.push(e.role, e.company, e.description, ...(e.achievements || []), ...(e.stack || [])));
  Object.values(r.skills).forEach((arr) => parts.push(...arr));
  r.projects.forEach((p) => parts.push(p.title, p.description, ...(p.stack || [])));
  return parts.join(" ");
}

export function scoreResume(r, jd) {
  const out = { total: 0, parts: [] };

  const filled = ["summary", "skills", "experience", "education"].filter((k) =>
    k === "skills" ? Object.values(r.skills).some((a) => a.length) : has(r[k])).length;
  out.parts.push({ label: "Core sections", got: Math.round((filled / 4) * 25), max: 25 });

  const bullets = r.experience.flatMap((e) => e.achievements || []);
  const withNum = bullets.filter((b) => /\d/.test(b)).length;
  out.parts.push({ label: "Quantified impact", got: bullets.length ? Math.round((withNum / bullets.length) * 20) : 0, max: 20 });

  const c = r.personal;
  const contact = [c.email, c.phone, c.location, c.links.linkedin].filter(has).length;
  out.parts.push({ label: "Contact complete", got: Math.round((contact / 4) * 15), max: 15 });

  let kw;
  if (jd && jd.trim()) {
    const freq = {};
    tokenize(jd).forEach((t) => { if (!STOP.has(t) && t.length > 2) freq[t] = (freq[t] || 0) + 1; });
    const top = [...new Set(tokenize(jd))].filter((t) => !STOP.has(t) && t.length > 2)
      .sort((a, b) => (freq[b] || 0) - (freq[a] || 0)).slice(0, 24);
    const rt = new Set(tokenize(resumeText(r)));
    const matched = [], missing = [];
    top.forEach((t) => (rt.has(t) ? matched : missing).push(t));
    kw = top.length ? Math.round((matched.length / top.length) * 40) : 0;
    out.missing = missing.slice(0, 12);
  } else {
    kw = bullets.length >= 6 ? 30 : Math.round((bullets.length / 6) * 30);
  }
  out.parts.push({ label: jd ? "JD keyword match" : "Depth of content", got: kw, max: 40 });

  out.total = out.parts.reduce((s, p) => s + p.got, 0);
  return out;
}
