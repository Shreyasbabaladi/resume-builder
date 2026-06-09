/**
 * UI/panel — Edit tab: enable/disable + drag-reorder sections, show validation,
 * and open the raw JSON editor.
 */

import React from "react";
import { SECTION_META } from "../../domain/sections.js";

export default function EditTab({ vm }) {
  const { r, edit, dragKey, setDragKey, reorder, toggleSection, warnings, openJson } = vm;

  return (
    <div className="pane">
      <div className="muted">
        {edit
          ? "Inline editing is ON — click any text on the resume to edit it. Toggling a section on reveals its “+ add” controls."
          : "Tip: turn on “Edit inline” above, then click text on the resume to edit. Toggling a section on will switch it on for you."}
      </div>

      <label className="lbl">Sections — drag to reorder, toggle to show</label>
      <div className="seclist">
        {r.order.map((k) => (
          <div key={k} className={`secrow ${dragKey === k ? "dragging" : ""}`}
            draggable onDragStart={() => setDragKey(k)} onDragOver={(e) => e.preventDefault()} onDrop={() => reorder(k)}>
            <span className="grip">⋮⋮</span>
            <span className="secname">{SECTION_META[k].label}{SECTION_META[k].required && <em className="req">req</em>}</span>
            <label className="switch">
              <input type="checkbox" checked={r.enabled[k]} onChange={(e) => toggleSection(k, e.target.checked)} />
              <span className="slider" />
            </label>
          </div>
        ))}
      </div>

      <label className="lbl">Validation</label>
      {warnings.length === 0
        ? <div className="ok">All checks pass ✓</div>
        : <div className="warns">{warnings.map((w, i) => <div key={i}>⚠ {w}</div>)}</div>}

      <button className="ghost wide" onClick={openJson}>Open raw JSON editor</button>
    </div>
  );
}
