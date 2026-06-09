/**
 * UI/panel — Design tab: template, accent colour, density, and font scale.
 * All write to meta via the patch command.
 */

import React from "react";
import { ACCENTS } from "../../domain/sections.js";
import { templateStrategies } from "../../strategies/templates.js";

export default function DesignTab({ vm }) {
  const { r, api } = vm;
  const setMeta = (key, value) => api.patch(["meta", key], value);

  return (
    <div className="pane">
      <label className="lbl">Template</label>
      <div className="tpl">
        {Object.entries(templateStrategies).map(([id, t]) => (
          <button key={id} className={r.meta.template === id ? "tplb on" : "tplb"} onClick={() => setMeta("template", id)}>{t.name}</button>
        ))}
      </div>

      <label className="lbl">Accent</label>
      <div className="swatches">
        {ACCENTS.map((a) => (
          <button key={a} className={`sw ${r.meta.accent === a ? "on" : ""}`} style={{ background: a }} onClick={() => setMeta("accent", a)} />
        ))}
      </div>

      <label className="lbl">Density</label>
      <div className="tpl">
        {["compact", "comfortable", "spacious"].map((d) => (
          <button key={d} className={r.meta.density === d ? "tplb on" : "tplb"} onClick={() => setMeta("density", d)}>{d}</button>
        ))}
      </div>

      <label className="lbl">Font scale — {Math.round(r.meta.fontScale * 100)}%</label>
      <input type="range" min="0.85" max="1.2" step="0.05" value={r.meta.fontScale}
        onChange={(e) => setMeta("fontScale", parseFloat(e.target.value))} className="range" />
    </div>
  );
}
