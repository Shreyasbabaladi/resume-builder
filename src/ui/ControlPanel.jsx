/**
 * UI — ControlPanel: the left sidebar. Owns transient panel UI state (active
 * tab, prompt/JD text, loading/error, drag target, JSON buffer), derives the
 * score and validation, and assembles a view-model (`vm`) passed to each tab.
 * All document mutations go through `api` from the store.
 */

import React, { useMemo, useRef, useState } from "react";
import { useResume } from "../state/ResumeContext.jsx";
import { scoreResume } from "../domain/scoring.js";
import { validate } from "../domain/validation.js";
import { aiService } from "../services/aiService.js";
import { exportStrategies } from "../strategies/exporters.js";
import { STYLES } from "../styles/styles.js";
import AiTab from "./panel/AiTab.jsx";
import EditTab from "./panel/EditTab.jsx";
import DesignTab from "./panel/DesignTab.jsx";
import ExportTab from "./panel/ExportTab.jsx";
import JsonTab from "./panel/JsonTab.jsx";

const TABS = ["ai", "edit", "design", "export"];

export default function ControlPanel({ edit, setEdit, paperRef }) {
  const { state, api } = useResume();
  const r = state.present;

  const [tab, setTab] = useState("ai");
  const [instruction, setInstruction] = useState("");
  const [jd, setJd] = useState("");
  const [rawResume, setRawResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [jsonText, setJsonText] = useState("");
  const [jsonErr, setJsonErr] = useState("");
  const [dragKey, setDragKey] = useState(null);
  const fileRef = useRef(null);

  const score = useMemo(() => scoreResume(r, jd), [r, jd]);
  const warnings = useMemo(() => validate(r), [r]);

  /* ---- handlers ---- */
  const runAI = async (mode) => {
    if (mode === "parse" && !rawResume.trim()) return setErr("Paste resume text to parse.");
    if (mode !== "parse" && !instruction.trim() && !jd.trim()) return setErr("Add an instruction or paste a JD.");
    setErr(""); setLoading(true);
    try {
      const out = await aiService.run({ resume: r, instruction: mode === "parse" ? rawResume : instruction, jd, mode });
      api.applyAI(out.resume, out.changes, out.suggestions);
      if (mode !== "parse") setInstruction("");
    } catch (e) {
      setErr(e.message || "Failed.");
    } finally {
      setLoading(false);
    }
  };

  const openJson = () => { setJsonText(JSON.stringify(r, null, 2)); setJsonErr(""); setTab("json"); };
  const applyJson = () => {
    try { api.setDoc(JSON.parse(jsonText)); setJsonErr(""); setTab("edit"); }
    catch (e) { setJsonErr(e.message); }
  };

  const reorder = (key) => {
    if (!dragKey || dragKey === key) return;
    const o = [...r.order];
    o.splice(o.indexOf(dragKey), 1);
    o.splice(o.indexOf(key), 0, dragKey);
    api.patch(["order"], o);
    setDragKey(null);
  };

  const toggleSection = (key, on) => { api.patch(["enabled", key], on); if (on) setEdit(true); };

  const onPickFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => { try { api.setDoc(JSON.parse(rd.result)); } catch { setErr("Invalid JSON file"); } };
    rd.readAsText(f);
  };

  const runExport = (id, opts = {}) =>
    exportStrategies[id].run({ r, css: STYLES, paperNode: paperRef.current, onInfo: setErr, ...opts });

  /* ---- view-model handed to each tab ---- */
  const vm = {
    r, state, api, edit, setTab,
    jd, setJd, instruction, setInstruction, rawResume, setRawResume,
    loading, err, score, warnings,
    jsonText, setJsonText, jsonErr,
    dragKey, setDragKey, fileRef,
    runAI, openJson, applyJson, reorder, toggleSection, onPickFile, runExport,
  };

  return (
    <aside className="panel">
      <div className="brand">
        <div className="mark">▣</div>
        <div><div className="bt">Resume Forge</div><div className="bs">flux store · one source of truth</div></div>
        <div className={`score s${score.total >= 75 ? "hi" : score.total >= 50 ? "mid" : "lo"}`}>{score.total}</div>
      </div>

      <div className="undobar">
        <button className="ghost" disabled={!state.past.length} onClick={api.undo}>↩ Undo</button>
        <button className="ghost" disabled={!state.future.length} onClick={api.redo}>↪ Redo</button>
        <button className={edit ? "ghost on" : "ghost"} onClick={() => setEdit(!edit)}>{edit ? "✓ Editing" : "✎ Edit inline"}</button>
      </div>

      <div className="tabs">
        {TABS.map((t) => <button key={t} className={tab === t ? "tab on" : "tab"} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === "ai" && <AiTab vm={vm} />}
      {tab === "edit" && <EditTab vm={vm} />}
      {tab === "design" && <DesignTab vm={vm} />}
      {tab === "export" && <ExportTab vm={vm} />}
      {tab === "json" && <JsonTab vm={vm} />}
    </aside>
  );
}
