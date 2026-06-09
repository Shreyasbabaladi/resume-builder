/**
 * Domain — section catalogue and shared constants.
 * Pure data, no React and no side effects. This is the single place that
 * declares which sections exist, their labels, whether they're required, and
 * whether they belong in the sidebar column of the two-column template.
 */

export const SECTION_META = {
  summary:        { label: "Professional Summary", required: true,  side: false },
  skills:         { label: "Skills",               required: true,  side: true  },
  experience:     { label: "Experience",           required: true,  side: false },
  projects:       { label: "Projects",             required: false, side: false },
  education:      { label: "Education",             required: true,  side: false },
  certifications: { label: "Certifications",        required: false, side: true  },
  achievements:   { label: "Achievements",          required: false, side: false },
  openSource:     { label: "Open Source",           required: false, side: false },
  publications:   { label: "Publications",          required: false, side: false },
  languages:      { label: "Languages",             required: false, side: true  },
  awards:         { label: "Awards",                required: false, side: false },
  volunteer:      { label: "Volunteer Experience",  required: false, side: false },
  interests:      { label: "Interests",             required: false, side: true  },
};

export const SECTION_ORDER = Object.keys(SECTION_META);

export const SKILL_CATS = ["Frontend", "Backend", "DevOps", "Cloud", "Database", "Tools", "Soft Skills"];

export const ACCENTS = ["#1f2d4d", "#0f766e", "#7c3aed", "#b91c1c", "#b45309", "#1e3a8a", "#111827", "#0e7490"];
