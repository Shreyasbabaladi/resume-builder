/**
 * Domain — immutability helpers used across the store and services.
 */

/** Structural deep clone (the document is plain JSON, so this is sufficient). */
export const clone = (o) => JSON.parse(JSON.stringify(o));

/**
 * Immutable deep set by path, e.g. setIn(doc, ["experience", 0, "role"], "Lead").
 * Returns a new object; the input is never mutated.
 */
export function setIn(obj, path, value) {
  const next = clone(obj);
  let cur = next;
  for (let i = 0; i < path.length - 1; i++) cur = cur[path[i]];
  cur[path[path.length - 1]] = value;
  return next;
}

/** Truthy for non-empty strings/arrays — used to decide whether to render. */
export const has = (v) => v && (Array.isArray(v) ? v.length : String(v).trim());
