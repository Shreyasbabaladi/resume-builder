/**
 * UI/panel — AI tab: JD + prompt, the Update action, ATS score, change log,
 * suggestions, and the import/parse tools.
 */

import React from "react";

const QUICK = [
  "Add metrics to my bullets",
  "Rewrite with stronger action verbs",
  "Shorten the summary to 3 lines",
  "Make it suitable for a Staff Frontend Engineer role",
];

export default function AiTab({ vm }) {
  const { state, jd, setJd, instruction, setInstruction, rawResume, setRawResume,
    loading, err, score, runAI, fileRef, onPickFile } = vm;

  return (
    <div className="pane">
      <label className="lbl">Job description (optional)</label>
      <textarea className="ta jd" placeholder="Paste the JD — the resume reshapes to match it…"
        value={jd} onChange={(e) => setJd(e.target.value)} />

      <label className="lbl">Prompt</label>
      <textarea className="ta" placeholder='e.g. "Tailor for Senior Frontend Engineer, emphasize performance work"'
        value={instruction} onChange={(e) => setInstruction(e.target.value)} />

      <div className="chips">
        {QUICK.map((q) => <button key={q} className="qchip" onClick={() => setInstruction(q)}>{q}</button>)}
      </div>

      <button className="primary" disabled={loading} onClick={() => runAI("edit")}>
        {loading ? <span className="sp"><i className="spin" /> Reshaping…</span> : "✦ Update resume"}
      </button>
      {err && <div className="err">{err}</div>}

      <div className="ats">
        <div className="ats-h">ATS score <b>{score.total}/100</b></div>
        {score.parts.map((p) => (
          <div className="bar" key={p.label}>
            <span>{p.label}</span>
            <div className="track"><div className="fill" style={{ width: `${(p.got / p.max) * 100}%` }} /></div>
            <em>{p.got}/{p.max}</em>
          </div>
        ))}
        {score.missing?.length > 0 && (
          <div className="miss">Missing JD keywords: {score.missing.map((m, i) => <span key={i} className="mk">{m}</span>)}</div>
        )}
      </div>

      {state.suggestions.length > 0 && (
        <div className="sugg"><div className="log-h">Suggestions</div>
          {state.suggestions.map((s, i) => <div className="log-item" key={i}>• {s}</div>)}
        </div>
      )}
      {state.log.length > 0 && (
        <div className="log"><div className="log-h">Change log</div>
          {state.log.map((c, i) => <div className="log-item" key={i}>{c.note}</div>)}
        </div>
      )}

      <details className="parse">
        <summary>Import / parse a resume</summary>
        <textarea className="ta" placeholder="Paste raw resume text…" value={rawResume} onChange={(e) => setRawResume(e.target.value)} />
        <button className="ghost wide" disabled={loading} onClick={() => runAI("parse")}>Parse text → JSON</button>
        <input ref={fileRef} type="file" accept=".json" style={{ display: "none" }} onChange={onPickFile} />
        <button className="ghost wide" onClick={() => fileRef.current.click()}>Import .json file</button>
      </details>
    </div>
  );
}
