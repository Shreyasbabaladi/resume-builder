/**
 * UI — section renderer registry.
 * `buildRenderers(r, ops)` returns a map of sectionId -> render function. Adding
 * a section type means adding one entry here. Each renderer reads from the
 * document `r` and mutates only through `ops` (the Command surface).
 */

import React from "react";
import Editable from "./Editable.jsx";
import { has } from "../domain/immutable.js";
import { SKILL_CATS } from "../domain/sections.js";

export function buildRenderers(r, ops) {
  const { edit, patch, addItem, delItem, addBullet, delBullet } = ops;
  const E = (props) => <Editable editable={edit} {...props} />;

  const SimpleList = (key, render, addLabel) => () => (
    <>
      {r[key].map((it, i) => (
        <div className="r-item compact" key={i}>
          {render(it, i)}
          {edit && <button className="mini del item-del" onClick={() => delItem(key, i)}>×</button>}
        </div>
      ))}
      {edit && <button className="addsection" onClick={() => addItem(key)}>+ {addLabel}</button>}
    </>
  );

  return {
    summary: () => (
      <E tag="p" className="r-summary" multiline placeholder="Professional summary…"
        value={r.summary} onCommit={(v) => patch(["summary"], v)} />
    ),

    skills: () => (
      <div className="r-skills">
        {SKILL_CATS.filter((c) => r.skills[c]?.length).map((c) => (
          <div className="r-skillrow" key={c}>
            <span className="r-skillcat">{c}</span>
            <div className="r-chips">
              {r.skills[c].map((s, i) => (
                <E key={i} className="r-chip" value={s}
                  onCommit={(v) => { const a = [...r.skills[c]]; v ? (a[i] = v) : a.splice(i, 1); patch(["skills", c], a); }} />
              ))}
              {edit && <button className="addchip" onClick={() => patch(["skills", c], [...r.skills[c], "New"])}>+</button>}
            </div>
          </div>
        ))}
      </div>
    ),

    experience: () => (
      <>
        {r.experience.map((e, i) => (
          <div className="r-item" key={i}>
            <div className="r-row">
              <E className="r-role" value={e.role} onCommit={(v) => patch(["experience", i, "role"], v)} />
              <E className="r-dates" value={e.duration} onCommit={(v) => patch(["experience", i, "duration"], v)} />
            </div>
            <div className="r-row sub">
              <E className="r-org" value={e.company} onCommit={(v) => patch(["experience", i, "company"], v)} />
              <E className="r-loc" value={e.location} onCommit={(v) => patch(["experience", i, "location"], v)} />
            </div>
            {(has(e.description) || edit) && (
              <E tag="p" className="r-desc" multiline placeholder="Optional role description…"
                value={e.description} onCommit={(v) => patch(["experience", i, "description"], v)} />
            )}
            <ul className="r-bullets">
              {(e.achievements || []).map((b, j) => (
                <li key={j}>
                  <E multiline value={b} onCommit={(v) => { v.trim() ? patch(["experience", i, "achievements", j], v) : delBullet(i, j); }} />
                  {edit && <button className="mini del" onClick={() => delBullet(i, j)}>×</button>}
                </li>
              ))}
              {edit && <li className="addline"><button className="mini" onClick={() => addBullet(i)}>+ bullet</button></li>}
            </ul>
            {has(e.stack) && (
              <div className="r-stack">
                {e.stack.map((t, k) => (
                  <E key={k} className="r-tag" value={t}
                    onCommit={(v) => { const a = [...e.stack]; v ? (a[k] = v) : a.splice(k, 1); patch(["experience", i, "stack"], a); }} />
                ))}
                {edit && <button className="addchip sm" onClick={() => patch(["experience", i, "stack"], [...e.stack, "Tech"])}>+</button>}
              </div>
            )}
            {edit && <button className="mini del item-del" onClick={() => delItem("experience", i)}>remove role</button>}
          </div>
        ))}
        {edit && <button className="addsection" onClick={() => addItem("experience")}>+ Add experience</button>}
      </>
    ),

    projects: () => (
      <>
        {r.projects.map((p, i) => (
          <div className="r-item" key={i}>
            <div className="r-row">
              <E className="r-role" value={p.title} onCommit={(v) => patch(["projects", i, "title"], v)} />
              <E className="r-dates" value={p.links?.github || p.links?.live || ""} onCommit={(v) => patch(["projects", i, "links", "github"], v)} />
            </div>
            <E tag="p" className="r-desc" multiline value={p.description} onCommit={(v) => patch(["projects", i, "description"], v)} />
            {has(p.stack) && <div className="r-stack">{p.stack.map((t, k) => <span className="r-tag" key={k}>{t}</span>)}</div>}
            {edit && <button className="mini del item-del" onClick={() => delItem("projects", i)}>remove</button>}
          </div>
        ))}
        {edit && <button className="addsection" onClick={() => addItem("projects")}>+ Add project</button>}
      </>
    ),

    education: () => (
      <>
        {r.education.map((e, i) => (
          <div className="r-item" key={i}>
            <div className="r-row">
              <E className="r-role" value={e.degree} onCommit={(v) => patch(["education", i, "degree"], v)} />
              <E className="r-dates" value={e.duration} onCommit={(v) => patch(["education", i, "duration"], v)} />
            </div>
            <E className="r-org" value={e.institution} onCommit={(v) => patch(["education", i, "institution"], v)} />
            {(has(e.gpa) || edit) && <E className="r-detail" placeholder="GPA (optional)" value={e.gpa} onCommit={(v) => patch(["education", i, "gpa"], v)} />}
            {(has(e.description) || edit) && <E tag="p" className="r-desc" multiline value={e.description} onCommit={(v) => patch(["education", i, "description"], v)} />}
            {edit && <button className="mini del item-del" onClick={() => delItem("education", i)}>remove</button>}
          </div>
        ))}
        {edit && <button className="addsection" onClick={() => addItem("education")}>+ Add education</button>}
      </>
    ),

    certifications: SimpleList("certifications", (c, i) => (
      <div className="r-row">
        <E className="r-role sm" value={c.name} onCommit={(v) => patch(["certifications", i, "name"], v)} />
        <E className="r-dates" value={c.year} onCommit={(v) => patch(["certifications", i, "year"], v)} />
      </div>
    ), "certification"),

    achievements: () => (
      <ul className="r-bullets">
        {r.achievements.map((a, i) => (
          <li key={i}>
            <E multiline value={a} onCommit={(v) => { v.trim() ? patch(["achievements", i], v) : delItem("achievements", i); }} />
            {edit && <button className="mini del" onClick={() => delItem("achievements", i)}>×</button>}
          </li>
        ))}
        {edit && <li className="addline"><button className="mini" onClick={() => addItem("achievements")}>+ add</button></li>}
      </ul>
    ),

    openSource: SimpleList("openSource", (o, i) => (
      <>
        <E className="r-role sm" value={o.name} onCommit={(v) => patch(["openSource", i, "name"], v)} />
        <E tag="p" className="r-desc" multiline value={o.description} onCommit={(v) => patch(["openSource", i, "description"], v)} />
      </>
    ), "contribution"),

    publications: SimpleList("publications", (pb, i) => (
      <div className="r-row">
        <E className="r-role sm" value={pb.title} onCommit={(v) => patch(["publications", i, "title"], v)} />
        <E className="r-dates" value={pb.year} onCommit={(v) => patch(["publications", i, "year"], v)} />
      </div>
    ), "publication"),

    languages: () => (
      <div className="r-chips">
        {r.languages.map((l, i) => (
          <span className="r-chip" key={i}>
            <E value={l.name} onCommit={(v) => patch(["languages", i, "name"], v)} />{l.level ? ` · ${l.level}` : ""}
          </span>
        ))}
        {edit && <button className="addchip" onClick={() => addItem("languages")}>+</button>}
      </div>
    ),

    awards: SimpleList("awards", (a, i) => (
      <div className="r-row">
        <E className="r-role sm" value={a.name} onCommit={(v) => patch(["awards", i, "name"], v)} />
        <E className="r-dates" value={a.year} onCommit={(v) => patch(["awards", i, "year"], v)} />
      </div>
    ), "award"),

    volunteer: SimpleList("volunteer", (vv, i) => (
      <>
        <div className="r-row">
          <E className="r-role sm" value={vv.role} onCommit={(v) => patch(["volunteer", i, "role"], v)} />
          <E className="r-dates" value={vv.duration} onCommit={(v) => patch(["volunteer", i, "duration"], v)} />
        </div>
        <E className="r-org" value={vv.org} onCommit={(v) => patch(["volunteer", i, "org"], v)} />
      </>
    ), "role"),

    interests: () => (
      <div className="r-chips">
        {r.interests.map((it, i) => (
          <E key={i} className="r-chip" value={it}
            onCommit={(v) => { const a = [...r.interests]; v ? (a[i] = v) : a.splice(i, 1); patch(["interests"], a); }} />
        ))}
        {edit && <button className="addchip" onClick={() => patch(["interests"], [...r.interests, "Interest"])}>+</button>}
      </div>
    ),
  };
}
