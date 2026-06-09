/**
 * UI — Preview: renders the resume "paper" from the document.
 * Chooses a layout via the template strategy and places sidebar vs main
 * sections by their `side` flag. Empty sections are hidden unless editing.
 */

import React, { forwardRef } from "react";
import Editable from "./Editable.jsx";
import { buildRenderers } from "./sectionRenderers.jsx";
import { has } from "../domain/immutable.js";
import { SECTION_META } from "../domain/sections.js";
import { templateStrategies } from "../strategies/templates.js";

const Preview = forwardRef(function Preview({ r, ops }, ref) {
  const renderers = buildRenderers(r, ops);
  const { edit } = ops;
  const p = r.personal;
  const contact = [p.phone, p.email, p.location, p.links.linkedin, p.links.github, p.links.website].filter(Boolean);

  const visible = r.order.filter((k) =>
    r.enabled[k] && (edit || k === "summary" || k === "skills" || (Array.isArray(r[k]) ? r[k].length : has(r[k])))
  );

  const Section = ({ id }) => {
    const Body = renderers[id];
    return Body ? (
      <section className="r-sec"><h2 className="r-h2">{SECTION_META[id].label}</h2><Body /></section>
    ) : null;
  };

  const Header = () => (
    <header className="r-head">
      <Editable tag="h1" className="r-name" editable={edit} value={p.name} onCommit={(v) => ops.patch(["personal", "name"], v)} />
      <Editable tag="div" className="r-title" editable={edit} value={p.title} onCommit={(v) => ops.patch(["personal", "title"], v)} />
    </header>
  );

  const layout = templateStrategies[r.meta.template]?.layout || "single";

  if (layout === "two-col") {
    const side = visible.filter((k) => SECTION_META[k].side);
    const main = visible.filter((k) => !SECTION_META[k].side);
    return (
      <div className="paper sidebar" data-density={r.meta.density} ref={ref}>
        <div className="sb-head"><Header /></div>
        <div className="sb-body">
          <aside className="sb-left">
            <section className="r-sec">
              <h2 className="r-h2">Contact</h2>
              <div className="r-contact col">{contact.map((c, i) => <span key={i}>{c}</span>)}</div>
            </section>
            {side.map((id) => <Section id={id} key={id} />)}
          </aside>
          <main className="sb-right">{main.map((id) => <Section id={id} key={id} />)}</main>
        </div>
      </div>
    );
  }

  return (
    <div className={`paper ${r.meta.template}`} data-density={r.meta.density} ref={ref}>
      <Header />
      <div className="r-contact">{contact.map((c, i) => <span key={i}>{c}</span>)}</div>
      {visible.map((id) => <Section id={id} key={id} />)}
    </div>
  );
});

export default Preview;
