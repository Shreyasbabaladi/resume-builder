/**
 * UI/panel — JSON tab: edit the single source of truth directly.
 */

import React from "react";

export default function JsonTab({ vm }) {
  const { jsonText, setJsonText, jsonErr, applyJson, setTab } = vm;

  return (
    <div className="pane">
      <label className="lbl">Source JSON (single source of truth)</label>
      <textarea className="ta json" spellCheck={false} value={jsonText} onChange={(e) => setJsonText(e.target.value)} />
      {jsonErr && <div className="err">{jsonErr}</div>}
      <button className="primary" onClick={applyJson}>Apply JSON</button>
      <button className="ghost wide" onClick={() => setTab("edit")}>Close</button>
    </div>
  );
}
