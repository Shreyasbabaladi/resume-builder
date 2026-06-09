/**
 * Service — persistence repository (Adapter).
 * Isolates storage behind load/save so the rest of the app never touches the
 * browser API directly. Swap this implementation for IndexedDB or a backend
 * without changing any caller.
 */

const STORAGE_KEY = "resume-forge:doc-v3";

export const storageRepository = {
  async load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  async save(doc) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      /* quota or privacy mode — non-fatal */
    }
  },
};
