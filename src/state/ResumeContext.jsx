/**
 * State binding — Context provider + useResume() hook (the Observer layer).
 * Distributes the store to the tree and exposes Command creators as `api`.
 * The UI may ONLY mutate state through `api`; it never dispatches raw actions
 * or touches the document directly.
 */

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { reducer, initState } from "../store/reducer.js";
import { Action } from "../store/actions.js";
import { storageRepository } from "../services/storageRepository.js";

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initState);

  // Hydrate persisted document once on mount.
  useEffect(() => {
    (async () => {
      const doc = await storageRepository.load();
      if (doc) dispatch({ type: Action.HYDRATE, doc });
    })();
  }, []);

  // Persist on change (debounced).
  useEffect(() => {
    const t = setTimeout(() => storageRepository.save(state.present), 500);
    return () => clearTimeout(t);
  }, [state.present]);

  // Command creators — the only mutation surface exposed to the UI.
  const api = useMemo(() => ({
    patch: (path, value) => dispatch({ type: Action.PATCH, path, value }),
    setDoc: (doc) => dispatch({ type: Action.SET_DOC, doc }),
    addItem: (key) => dispatch({ type: Action.ADD_ITEM, key }),
    delItem: (key, index) => dispatch({ type: Action.DEL_ITEM, key, index }),
    addBullet: (index) => dispatch({ type: Action.ADD_BULLET, index }),
    delBullet: (index, bullet) => dispatch({ type: Action.DEL_BULLET, index, bullet }),
    applyAI: (doc, changes, suggestions) => dispatch({ type: Action.AI_RESULT, doc, changes, suggestions }),
    restore: (snap) => dispatch({ type: Action.RESTORE, snap }),
    undo: () => dispatch({ type: Action.UNDO }),
    redo: () => dispatch({ type: Action.REDO }),
  }), []);

  const value = useMemo(() => ({ state, api }), [state, api]);
  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within ResumeProvider");
  return ctx;
}
