/**
 * Strategy — template registry.
 * Each entry declares a display name and a layout the Preview understands.
 * Add a new template by adding an entry (and, if it's a new layout, handling it
 * in Preview) — no other code changes.
 */
export const templateStrategies = {
  sidebar: { name: "Sidebar", layout: "two-col" },
  single:  { name: "Modern",  layout: "single" },
  compact: { name: "Compact", layout: "single" },
};
