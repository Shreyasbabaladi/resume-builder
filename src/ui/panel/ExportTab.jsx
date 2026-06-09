/**
 * UI/panel — Export tab: PDF (one-page or A4), DOCX, JSON, copy, and the
 * Memento-backed version history with one-click restore.
 */

import React from "react";

export default function ExportTab({ vm }) {
  const { r, state, api, runExport } = vm;

  return (
    <div className="pane">
      <button className="primary" onClick={() => runExport("pdf", { fit: true })}>⎙ Export PDF — one page (matches preview)</button>
      <button className="ghost wide" onClick={() => runExport("pdf", { fit: false })}>⎙ Export PDF — A4 (paginated)</button>
      <div className="muted">
        One-page sizes the PDF to fit all content like the preview. A4 uses standard pages — pick it if an employer or ATS
        requires letter/A4. In the print dialog, keep “Background graphics” on.
      </div>

      <button className="ghost wide" onClick={() => runExport("docx")}>⤓ Export DOCX (Word)</button>
      <button className="ghost wide" onClick={() => runExport("json")}>⤓ Export JSON</button>
      <button className="ghost wide" onClick={() => navigator.clipboard?.writeText(JSON.stringify(r, null, 2))}>⧉ Copy JSON</button>

      <label className="lbl">Version history (Memento)</label>
      <div className="hist">
        {state.past.length === 0 && <div className="muted">No versions yet.</div>}
        {[...state.past].reverse().map((snap, i) => {
          const d = JSON.parse(snap);
          return (
            <button key={i} className="histrow" onClick={() => api.restore(snap)}>
              <span>{d.personal?.name || "version"} · {state.past.length - i}</span><em>restore</em>
            </button>
          );
        })}
      </div>
    </div>
  );
}
