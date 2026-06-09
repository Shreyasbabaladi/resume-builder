/**
 * UI — Shell: top-level layout. Owns the inline-edit flag (shared between the
 * panel toggle and the preview) and the ref to the rendered paper (used by PDF
 * export). Injects the stylesheet once.
 */

import React, { useMemo, useRef, useState } from "react";
import { useResume } from "../state/ResumeContext.jsx";
import { STYLES } from "../styles/styles.js";
import ControlPanel from "./ControlPanel.jsx";
import Preview from "./Preview.jsx";

export default function Shell() {
  const { state, api } = useResume();
  const r = state.present;
  const paperRef = useRef(null);
  const [edit, setEdit] = useState(false);

  const ops = useMemo(() => ({
    edit,
    patch: api.patch,
    addItem: api.addItem,
    delItem: api.delItem,
    addBullet: api.addBullet,
    delBullet: api.delBullet,
  }), [edit, api]);

  return (
    <div className="app" style={{ ["--accent"]: r.meta.accent }}>
      <style>{STYLES}</style>
      <ControlPanel edit={edit} setEdit={setEdit} paperRef={paperRef} />
      <main className="stage" style={{ fontSize: `${r.meta.fontScale}rem` }}>
        <Preview r={r} ops={ops} ref={paperRef} />
      </main>
    </div>
  );
}
