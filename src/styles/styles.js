/**
 * Global stylesheet, exported as a string so it can be BOTH injected into the
 * app and embedded into the print window during PDF export (the exporter needs
 * the literal CSS text to style the generated document).
 */
export const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=JetBrains+Mono:wght@400;600&display=swap');
*{box-sizing:border-box}
.app{--bg:#0e1116;--panel:#141923;--line:#222a37;--mut:#7b8597;--txt:#e6eaf0;
  display:flex;min-height:760px;width:100%;background:radial-gradient(900px 400px at 78% -8%,#1b2230,transparent 60%),#0e1116;color:var(--txt);font-family:'Sora',system-ui,sans-serif}
.panel{width:360px;flex:0 0 360px;border-right:1px solid var(--line);padding:20px;display:flex;flex-direction:column;gap:12px;overflow:auto;max-height:100vh}
.brand{display:flex;align-items:center;gap:11px}
.mark{width:34px;height:34px;display:grid;place-items:center;background:var(--accent);color:#fff;border-radius:9px;font-size:15px}
.bt{font-weight:700;font-size:17px}.bs{font-family:'JetBrains Mono';font-size:9px;color:var(--mut);text-transform:uppercase;letter-spacing:.5px}
.score{margin-left:auto;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:15px;border:2px solid}
.shi{color:#5ee0a0;border-color:#1f6b4a;background:#10241b}.smid{color:#f1c150;border-color:#6b551f;background:#241f10}.slo{color:#f08f7a;border-color:#6b2c20;background:#241310}
.undobar{display:flex;gap:6px}.undobar .ghost{flex:1}.ghost.on{border-color:var(--accent);color:#fff;background:#1a2230}
.tabs{display:flex;gap:5px;background:#10141d;padding:4px;border-radius:10px}
.tab{flex:1;padding:8px 4px;border:0;background:transparent;color:var(--mut);cursor:pointer;border-radius:7px;font-family:'JetBrains Mono';font-size:11px;text-transform:uppercase;letter-spacing:.5px}
.tab.on{background:#222a37;color:#fff}
.pane{display:flex;flex-direction:column;gap:10px}
.lbl{font-family:'JetBrains Mono';font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--mut);margin-top:2px}
.ta{width:100%;resize:vertical;background:#10141d;color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:10px 11px;font-family:'Sora';font-size:13px;line-height:1.45;min-height:62px}
.ta:focus{outline:none;border-color:var(--accent)}.ta::placeholder{color:#5a6475}
.ta.jd{min-height:120px}.ta.json{min-height:360px;font-family:'JetBrains Mono';font-size:11px;line-height:1.5}
.chips{display:flex;flex-wrap:wrap;gap:5px}
.qchip{background:#161c27;border:1px solid var(--line);color:#c4ccd9;font-size:11.5px;padding:6px 9px;border-radius:18px;cursor:pointer;text-align:left;line-height:1.2}
.qchip:hover{border-color:var(--accent);color:#fff}
.primary{padding:11px 13px;border:0;border-radius:10px;background:var(--accent);color:#fff;cursor:pointer;font-weight:600;font-size:14px;font-family:'Sora'}
.primary:hover:not(:disabled){filter:brightness(1.12)}.primary:disabled{opacity:.65}
.sp{display:inline-flex;align-items:center;gap:8px}.spin{width:13px;height:13px;border:2px solid #ffffff55;border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.ghost{background:#10141d;border:1px solid var(--line);color:#c4ccd9;cursor:pointer;border-radius:9px;font-family:'JetBrains Mono';font-size:11.5px;padding:9px}
.ghost.wide{width:100%}.ghost:hover:not(:disabled){border-color:var(--accent);color:#fff}.ghost:disabled{opacity:.4;cursor:default}
.err{background:#2a1512;border:1px solid #6b2c20;color:#f0b8aa;font-size:12.5px;padding:8px 10px;border-radius:8px}
.ok{color:#7fe0aa;font-size:12.5px}.warns{display:flex;flex-direction:column;gap:4px;font-size:12px;color:#f1c98a}
.ats{background:#10151e;border:1px solid var(--line);border-radius:11px;padding:11px 12px;display:flex;flex-direction:column;gap:7px}
.ats-h{display:flex;justify-content:space-between;font-size:12px;color:var(--mut)}.ats-h b{color:#fff}
.bar{display:grid;grid-template-columns:1fr 70px auto;align-items:center;gap:8px;font-size:11px;color:#aeb6c4}
.track{height:6px;background:#1d2531;border-radius:4px;overflow:hidden}.fill{height:100%;background:var(--accent);border-radius:4px;transition:width .4s}
.bar em{font-style:normal;color:var(--mut);font-size:10px}
.miss{font-size:11px;color:var(--mut);display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.mk{background:#2a1f12;border:1px solid #5a4420;color:#f1c98a;padding:1px 6px;border-radius:5px;font-family:'JetBrains Mono';font-size:10px}
.log,.sugg{background:#10151e;border:1px solid var(--line);border-radius:10px;padding:9px 11px}
.log-h{font-family:'JetBrains Mono';font-size:9.5px;text-transform:uppercase;letter-spacing:1px;color:var(--mut);margin-bottom:5px}
.log-item{font-size:12px;color:#c4ccd9;line-height:1.4;padding:3px 0;border-top:1px solid #1c2330}.log-item:first-of-type{border-top:0}
.parse{border:1px solid var(--line);border-radius:10px;padding:9px 11px}.parse summary{cursor:pointer;font-size:12px;color:var(--mut)}.parse>*{margin-top:8px}
.seclist{display:flex;flex-direction:column;gap:5px}
.secrow{display:flex;align-items:center;gap:9px;background:#10141d;border:1px solid var(--line);border-radius:9px;padding:7px 9px;cursor:grab}.secrow.dragging{opacity:.4}
.grip{color:#4a5365;font-size:12px}.secname{flex:1;font-size:12.5px}.req{font-style:normal;font-size:9px;color:var(--mut);margin-left:6px;border:1px solid var(--line);padding:0 4px;border-radius:4px}
.switch{position:relative;width:34px;height:18px}.switch input{display:none}
.slider{position:absolute;inset:0;background:#2a3340;border-radius:20px;transition:.2s}
.slider:before{content:"";position:absolute;width:12px;height:12px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s}
.switch input:checked+.slider{background:var(--accent)}.switch input:checked+.slider:before{transform:translateX(16px)}
.tpl{display:flex;gap:6px}.tplb{flex:1;padding:9px 6px;background:#10141d;border:1px solid var(--line);color:#c4ccd9;border-radius:8px;cursor:pointer;font-size:11.5px;text-transform:capitalize}
.tplb.on{border-color:var(--accent);background:#1a2230;color:#fff}
.swatches{display:flex;gap:7px;flex-wrap:wrap}.sw{width:26px;height:26px;border-radius:7px;border:2px solid transparent;cursor:pointer}.sw.on{border-color:#fff;box-shadow:0 0 0 2px #0e1116,0 0 0 4px var(--accent)}
.range{width:100%;accent-color:var(--accent)}
.hist{display:flex;flex-direction:column;gap:4px;max-height:200px;overflow:auto}
.histrow{display:flex;justify-content:space-between;align-items:center;background:#10141d;border:1px solid var(--line);border-radius:8px;padding:7px 10px;cursor:pointer;color:#c4ccd9;font-size:12px}
.histrow:hover{border-color:var(--accent)}.histrow em{font-style:normal;font-size:10px;color:var(--mut)}
.muted{color:var(--mut);font-size:11.5px;line-height:1.4}
.stage{flex:1;padding:30px;overflow:auto;display:flex;justify-content:center;align-items:flex-start}
.paper{--c:var(--accent);width:100%;max-width:780px;background:#fff;color:#1c2330;border-radius:5px;box-shadow:0 30px 70px -30px #000,0 2px 10px -2px #0008;font-family:'Source Serif 4',Georgia,serif}
.paper[data-density=compact]{--gap:14px;--pad:34px 40px}.paper[data-density=comfortable]{--gap:20px;--pad:46px 52px}.paper[data-density=spacious]{--gap:28px;--pad:58px 60px}
.paper{padding:var(--pad,46px 52px)}
.r-name{font-family:'Sora';font-weight:700;font-size:34px;line-height:1.05;margin:0;color:#16202e;letter-spacing:-.5px}
.r-title{font-family:'Sora';font-weight:500;font-size:15px;color:var(--c);margin-top:3px}
.r-contact{display:flex;flex-wrap:wrap;gap:3px 14px;margin-top:10px;font-family:'Sora';font-size:12px;color:#475065}
.r-contact span{position:relative}.r-contact:not(.col) span:not(:last-child)::after{content:'·';position:absolute;right:-9px;color:#9aa3b2}
.r-contact.col{flex-direction:column;gap:5px}
.r-sec{margin-top:var(--gap,20px)}
.r-h2{font-family:'Sora';font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.8px;color:var(--c);margin:0 0 9px;padding-bottom:4px;border-bottom:1.5px solid #e4e8ef}
.r-summary{margin:0;font-size:14.5px;line-height:1.55;color:#39414f}
.r-item{margin-bottom:13px}.r-item.compact{margin-bottom:7px}
.r-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.r-row.sub{margin-top:1px}
.r-role{font-family:'Sora';font-weight:600;font-size:15px;color:#1c2735}.r-role.sm{font-size:13.5px}
.r-dates{font-family:'Sora';font-size:11.5px;color:#7a8294;white-space:nowrap}
.r-org{font-size:13.5px;color:var(--c);font-weight:600}.r-loc{font-size:12px;color:#7a8294;font-family:'Sora'}
.r-desc{margin:5px 0 0;font-size:13.5px;line-height:1.5;color:#454d5c}
.r-detail{font-size:12.5px;color:#566073;margin-top:2px}
.r-bullets{margin:6px 0 0;padding-left:17px}
.r-bullets li{font-size:13.5px;line-height:1.5;color:#3c4452;margin-bottom:3px;position:relative}
.r-stack{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
.r-tag{font-family:'Sora';font-size:10.5px;background:#f0f2f6;color:#566073;padding:2px 7px;border-radius:4px;border:1px solid #e4e8ef}
.r-skills{display:flex;flex-direction:column;gap:9px}.r-skillrow{display:flex;flex-direction:column;gap:5px}
.r-skillcat{font-family:'Sora';font-size:10.5px;font-weight:600;text-transform:uppercase;letter-spacing:.6px;color:#7a8294}
.r-chips{display:flex;flex-wrap:wrap;gap:5px}
.r-chip{font-family:'Sora';font-size:11.5px;background:#eef1f6;border:1px solid #e0e5ed;color:#39414f;padding:3px 9px;border-radius:5px}
.paper.sidebar{padding:0;overflow:hidden}
.sb-head{padding:34px 40px 18px;border-bottom:3px solid var(--c)}
.sb-head .r-name{text-align:center;font-size:38px}.sb-head .r-title{text-align:center;font-size:15px}
.sb-body{display:flex}
.sb-left{flex:0 0 230px;background:#f6f7f9;padding:24px 22px;border-right:1px solid #e6eaf0}
.sb-right{flex:1;padding:24px 30px;min-width:0}
.sb-left .r-sec:first-child,.sb-right .r-sec:first-child{margin-top:0}
.paper.compact .r-name{font-size:28px}.paper.compact{--gap:12px}
.edt{outline:none;border-radius:4px;transition:background .12s,box-shadow .12s}
.edt:hover{background:#fff7e6}.edt:focus{background:#fffaf0;box-shadow:0 0 0 2px var(--c)}
.edt:empty:before{content:attr(data-ph);color:#aab2bf}
.mini{background:none;border:0;color:#c0392b;cursor:pointer;font-size:11px;margin-left:6px}
.mini.del{opacity:0}li:hover .mini.del,.r-item:hover .item-del{opacity:.8}
.item-del{display:inline-block;margin-top:6px;font-family:'Sora';font-size:11px;color:#c0392b;background:none;border:0;cursor:pointer}
.addline{list-style:none;margin-left:-8px}
.addsection,.addchip{font-family:'Sora';font-size:11.5px;color:var(--c);background:#fff;border:1px dashed var(--c);border-radius:6px;padding:4px 9px;cursor:pointer;margin-top:6px}
.addchip{padding:2px 8px;border-radius:5px}.addchip.sm{padding:1px 6px}
@media(max-width:880px){.app{flex-direction:column}.panel{width:100%;flex:none;max-height:none;border-right:0;border-bottom:1px solid var(--line)}.sb-body{flex-direction:column}.sb-left{flex:none;border-right:0;border-bottom:1px solid #e6eaf0}.stage{padding:16px}}
@media print{.app{display:block;background:#fff}.panel{display:none}.stage{padding:0;overflow:visible}.paper{box-shadow:none;max-width:none;border-radius:0}.edt:hover,.edt:focus{background:none;box-shadow:none}.mini,.addsection,.addchip,.item-del{display:none!important}}
`;
