/**
 * Strategy — exporter registry.
 * Each exporter is `{ label, run(ctx) }` where ctx carries the document and,
 * for PDF, the live `.paper` DOM node and the stylesheet text. Add a new format
 * (e.g. LaTeX) by adding an entry — the Export tab renders whatever is here.
 */

import { SECTION_META, SKILL_CATS } from "../domain/sections.js";

/* ---- shared helpers ---- */
const download = (content, name, type) => {
  const b = new Blob([content], { type });
  const u = URL.createObjectURL(b);
  const a = document.createElement("a");
  a.href = u; a.download = name; a.click();
  URL.revokeObjectURL(u);
};
const fileName = (r, ext) => `${(r.personal.name || "resume").replace(/\s+/g, "_").toLowerCase()}.${ext}`;
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---- JSON ---- */
function exportJson({ r }) {
  download(JSON.stringify(r, null, 2), fileName(r, "json"), "application/json");
}

/* ---- DOCX (Word-openable HTML) ---- */
function exportDocx({ r }) {
  const sections = r.order.filter((k) => r.enabled[k]).map((k) => {
    let body = "";
    if (k === "summary") body = `<p>${esc(r.summary)}</p>`;
    else if (k === "skills") body = SKILL_CATS.filter((c) => r.skills[c]?.length).map((c) => `<p><b>${c}:</b> ${r.skills[c].map(esc).join(", ")}</p>`).join("");
    else if (k === "experience") body = r.experience.map((e) => `<p><b>${esc(e.role)}</b> — ${esc(e.company)} <i>(${esc(e.duration)})</i></p><ul>${(e.achievements || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`).join("");
    else if (k === "education") body = r.education.map((e) => `<p><b>${esc(e.degree)}</b> — ${esc(e.institution)} <i>(${esc(e.duration)})</i></p>`).join("");
    else if (k === "projects") body = r.projects.map((p) => `<p><b>${esc(p.title)}</b>: ${esc(p.description)}</p>`).join("");
    else if (Array.isArray(r[k])) body = `<ul>${r[k].map((x) => `<li>${esc(typeof x === "string" ? x : (x.name || x.title || x.role || ""))}</li>`).join("")}</ul>`;
    return body ? `<h2 style="border-bottom:1px solid #999">${SECTION_META[k].label}</h2>${body}` : "";
  }).join("");
  const contact = [r.personal.email, r.personal.phone, r.personal.location, r.personal.links.linkedin].filter(Boolean).map(esc).join(" · ");
  const html = `<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"></head><body style="font-family:Calibri,Arial"><h1>${esc(r.personal.name)}</h1><p><i>${esc(r.personal.title)}</i></p><p>${contact}</p>${sections}</body></html>`;
  download(html, fileName(r, "doc"), "application/msword");
}

/* ---- PDF (clean print window; fit=one page, else A4) ---- */
function exportPdf({ r, css, paperNode, onInfo, fit = true }) {
  if (!paperNode) return;
  // Print stylesheet that makes the PDF match the on-screen preview:
  //  - force colour printing (accents + grey sidebar band)
  //  - keep the same 780px content width as the preview so text wraps identically
  //  - float (not flex) columns so nothing tears when A4 mode paginates
  const printCss = `
:root{color-scheme:light}
*{ -webkit-print-color-adjust:exact !important; print-color-adjust:exact !important; }
html,body{margin:0;padding:0;background:#fff}
.app{display:block;background:#fff}
.stage{display:block;padding:0;margin:0;overflow:visible;font-size:${r.meta.fontScale}rem}
.paper{box-shadow:none !important;border-radius:0 !important;max-width:none;width:780px;margin:0 auto}
.mini,.addsection,.addchip,.item-del{display:none !important}
.edt:hover,.edt:focus{background:none !important;box-shadow:none !important}
[contenteditable]{-webkit-user-modify:read-only}
.r-item,.r-item.compact,.r-skillrow,.r-bullets li{break-inside:avoid;page-break-inside:avoid}
.r-h2{break-after:avoid;page-break-after:avoid}
.paper.sidebar .sb-body{display:block;background:linear-gradient(to right,#f6f7f9 0,#f6f7f9 230px,#fff 230px)}
.paper.sidebar .sb-body::after{content:"";display:table;clear:both}
.paper.sidebar .sb-left{float:left;width:230px;background:transparent;break-inside:avoid;page-break-inside:avoid}
.paper.sidebar .sb-right{margin-left:230px}
${fit ? "" : "@page{size:A4;margin:0}"}`;

  // In fit mode, measure the rendered height after fonts load and size the page
  // to exactly the content (780px wide, content tall) → a single continuous page.
  const sizing = fit
    ? "var p=document.querySelector('.paper');var h=Math.ceil(p.getBoundingClientRect().height)+2;var s=document.createElement('style');s.textContent='@page{size:780px '+h+'px;margin:0}';document.head.appendChild(s);"
    : "";
  const script =
    "window.addEventListener('load',function(){var done=false;function go(){if(done)return;done=true;" +
    sizing +
    "setTimeout(function(){window.focus();window.print();},180);}" +
    "if(document.fonts&&document.fonts.ready){document.fonts.ready.then(go);setTimeout(go,1500);}else{go();}});";

  const doc = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(r.personal.name || "Resume")}</title>
<style>${css}</style><style>${printCss}</style></head>
<body><div class="app" style="--accent:${r.meta.accent}"><div class="stage">${paperNode.outerHTML}</div></div>
<scr` + `ipt>${script}</scr` + `ipt></body></html>`;

  const w = window.open("", "_blank");
  if (w && w.document) { w.document.open(); w.document.write(doc); w.document.close(); }
  else { download(doc, fileName(r, "html"), "text/html"); onInfo?.("Popup blocked — a print-ready HTML file was downloaded. Open it and choose Print → Save as PDF."); }
}

export const exportStrategies = {
  json: { label: "JSON", run: exportJson },
  docx: { label: "DOCX (Word)", run: exportDocx },
  pdf:  { label: "PDF", run: exportPdf },
};
