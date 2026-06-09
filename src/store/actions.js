/**
 * Store — action types (the Command vocabulary).
 * Every state change is one of these commands dispatched to the reducer.
 */
export const Action = {
  HYDRATE: "HYDRATE",       // load persisted doc without touching history
  SET_DOC: "SET_DOC",       // replace the whole document (import / JSON apply)
  PATCH: "PATCH",           // immutable set at a path
  ADD_ITEM: "ADD_ITEM",     // append a blank item to a list section
  DEL_ITEM: "DEL_ITEM",     // remove an item from a list section
  ADD_BULLET: "ADD_BULLET", // append a bullet to an experience entry
  DEL_BULLET: "DEL_BULLET", // remove a bullet from an experience entry
  AI_RESULT: "AI_RESULT",   // apply an AI edit + record change log / suggestions
  RESTORE: "RESTORE",       // restore a Memento snapshot
  UNDO: "UNDO",
  REDO: "REDO",
};

export const HISTORY_LIMIT = 30;
