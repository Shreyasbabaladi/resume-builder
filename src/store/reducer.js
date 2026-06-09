/**
 * Store — the reducer (single source of truth) plus Memento history.
 *
 * State shape:
 *   { present, past[], future[], log[], suggestions[] }
 * `past`/`future` hold JSON snapshots for undo/redo and version restore.
 * Every mutating command snapshots the previous `present` via `withHistory`.
 */

import { clone, setIn } from "../domain/immutable.js";
import { normalize, blankItem } from "../domain/document.js";
import { SEED } from "../domain/seed.js";
import { Action, HISTORY_LIMIT } from "./actions.js";

export function initState() {
  return { present: SEED, past: [], future: [], log: [], suggestions: [] };
}

/** Produce a new state with `present` replaced and the old one pushed to history. */
function withHistory(state, present, extra = {}) {
  return {
    ...state,
    present,
    past: [...state.past, JSON.stringify(state.present)].slice(-HISTORY_LIMIT),
    future: [],
    ...extra,
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case Action.HYDRATE:
      return { ...state, present: normalize(action.doc) };

    case Action.SET_DOC:
      return withHistory(state, normalize(action.doc));

    case Action.PATCH:
      return withHistory(state, setIn(state.present, action.path, action.value));

    case Action.ADD_ITEM: {
      const { key } = action;
      const present = {
        ...clone(state.present),
        [key]: [...state.present[key], blankItem(key)],
        enabled: { ...state.present.enabled, [key]: true },
      };
      return withHistory(state, present);
    }
    case Action.DEL_ITEM: {
      const arr = [...state.present[action.key]];
      arr.splice(action.index, 1);
      return withHistory(state, setIn(state.present, [action.key], arr));
    }
    case Action.ADD_BULLET: {
      const arr = [...(state.present.experience[action.index].achievements || []), "New achievement"];
      return withHistory(state, setIn(state.present, ["experience", action.index, "achievements"], arr));
    }
    case Action.DEL_BULLET: {
      const arr = [...state.present.experience[action.index].achievements];
      arr.splice(action.bullet, 1);
      return withHistory(state, setIn(state.present, ["experience", action.index, "achievements"], arr));
    }

    case Action.AI_RESULT:
      return withHistory(state, normalize(action.doc), {
        log: [{ t: Date.now(), note: action.changes || "Updated." }, ...state.log].slice(0, 8),
        suggestions: action.suggestions || [],
      });

    case Action.RESTORE:
      return withHistory(state, JSON.parse(action.snap));

    case Action.UNDO: {
      if (!state.past.length) return state;
      const prev = state.past[state.past.length - 1];
      return {
        ...state,
        present: JSON.parse(prev),
        past: state.past.slice(0, -1),
        future: [JSON.stringify(state.present), ...state.future],
      };
    }
    case Action.REDO: {
      if (!state.future.length) return state;
      const next = state.future[0];
      return {
        ...state,
        present: JSON.parse(next),
        future: state.future.slice(1),
        past: [...state.past, JSON.stringify(state.present)],
      };
    }

    default:
      return state;
  }
}
