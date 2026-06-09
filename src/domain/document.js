/**
 * Domain — the resume document shape and its constructors.
 * `emptyDoc` and `normalize` guarantee shape stability: anything coming from the
 * AI, an import, or older persisted data is coerced back to the full schema.
 */

import { clone } from "./immutable.js";
import { SECTION_META, SECTION_ORDER, SKILL_CATS } from "./sections.js";

/** Factory for blank list items — keeps the reducer free of literals. */
export function blankItem(key) {
  const m = {
    experience: { company: "Company", role: "Role", duration: "2024 – Present", location: "", description: "", achievements: ["Achievement"], stack: [] },
    projects: { title: "Project", description: "", stack: [], links: { github: "", live: "" } },
    education: { institution: "Institution", degree: "Degree", duration: "", gpa: "", description: "" },
    certifications: { name: "Certification", issuer: "", year: "" },
    achievements: "Achievement",
    openSource: { name: "Project", description: "", link: "" },
    publications: { title: "Title", venue: "", year: "", link: "" },
    languages: { name: "Language", level: "" },
    awards: { name: "Award", issuer: "", year: "" },
    volunteer: { org: "Organization", role: "Role", duration: "", description: "" },
    interests: "Interest",
  };
  return clone(m[key]);
}

/** Canonical empty document — the schema every other doc is normalised against. */
export function emptyDoc() {
  return {
    meta: { template: "sidebar", accent: "#1f2d4d", fontScale: 1, density: "comfortable" },
    order: [...SECTION_ORDER],
    enabled: SECTION_ORDER.reduce((a, k) => ((a[k] = SECTION_META[k].required), a), {}),
    personal: { name: "", title: "", email: "", phone: "", location: "", links: { linkedin: "", github: "", website: "", portfolio: "" } },
    summary: "",
    skills: SKILL_CATS.reduce((a, c) => ((a[c] = []), a), {}),
    experience: [], projects: [], education: [], certifications: [], achievements: [],
    openSource: [], publications: [], languages: [], awards: [], volunteer: [], interests: [],
  };
}

/** Merge any partial document onto the canonical shape, filling gaps. */
export function normalize(doc) {
  const base = emptyDoc();
  const merged = { ...base, ...doc };
  merged.meta = { ...base.meta, ...(doc.meta || {}) };
  merged.personal = { ...base.personal, ...(doc.personal || {}) };
  merged.personal.links = { ...base.personal.links, ...((doc.personal || {}).links || {}) };
  merged.skills = { ...base.skills, ...(doc.skills || {}) };
  merged.enabled = { ...base.enabled, ...(doc.enabled || {}) };
  merged.order = Array.isArray(doc.order) && doc.order.length ? doc.order.filter((k) => SECTION_META[k]) : base.order;
  SECTION_ORDER.forEach((k) => { if (!merged.order.includes(k)) merged.order.push(k); });
  return merged;
}
