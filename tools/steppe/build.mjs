import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { PROJ_SRC, rawProj, fit, W } from "./proj.mjs";
import { CHAPTERS, CHAINS, SEAS, REGIONS, RIVERS, WALL, ARAL, BAIKAL } from "./mapdata.mjs";
import { CAMPAIGNS, LEGACY } from "./mongol.mjs";
import { FB_WATER, FB_ISLANDS } from "./fallback.mjs";
import { FAMS, TREE, TIMELINE, PEOPLE, GLOSS } from "./content.mjs";
import { TREE_EN, TIMELINE_EN, PEOPLE_EN, CAT_EN, GLOSS_EN } from "./content_en.mjs";
import { CSS } from "./style.mjs";
import { ANSWERS_ZH, ANSWERS_EN, CAMP_INTRO, LEG_INTRO, ALTAIC } from "./prose.mjs";

const { S, TX, TY, H } = fit();
// TARGET=site builds the version embedded in thecyper.github.io: local fonts, a build-time
// Natural Earth coastline (land-path.txt), English by default, and no third-party requests.
const SITE = process.env.TARGET === "site";
const OUT = process.env.OUT || "site-out";
const LAND = SITE ? readFileSync("land-path.txt", "utf8").trim() : "";
const pr = (lon, lat) => { const [x, y] = rawProj(lon, lat); return [+(x * S + TX).toFixed(1), +(-y * S + TY).toFixed(1)]; };
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const B = (zh, en) => `<span class="zh">${esc(zh)}</span><span class="en">${esc(en)}</span>`;
const Bh = (zh, en) => `<span class="zh">${zh}</span><span class="en">${en}</span>`;
const Bd = (zh, en, tag = "div", cls = "") => `<${tag} class="zh ${cls}">${zh}</${tag}><${tag} class="en ${cls}">${en}</${tag}>`;
const FAMX = { ...FAMS, sed: { name: "定居王朝", en: "Agrarian states" } };

// ---------- geometry ----------
function curve(p, closed) {
  const n = p.length;
  let d = `M${p[0][0]},${p[0][1]}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const g = (j) => closed ? p[(j + n) % n] : p[Math.max(0, Math.min(n - 1, j))];
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return closed ? d + "Z" : d;
}
const smooth = (pts) => { const p = pts.map(([a, b]) => pr(a, b)); return p.length < 3 ? "M" + p.map((q) => q.join(",")).join("L") : curve(p, false); };
const blob = (pts) => curve(pts.map(([a, b]) => pr(a, b)), true);
const poly = (pts) => "M" + pts.map(([a, b]) => pr(a, b).join(",")).join("L") + "Z";
function graticule() {
  let d = "";
  for (let lon = 0; lon <= 140; lon += 10) { const seg = []; for (let lat = 10; lat <= 66; lat += 2) seg.push(pr(lon, lat).join(",")); d += "M" + seg.join("L"); }
  for (let lat = 20; lat <= 60; lat += 10) { const seg = []; for (let lon = -10; lon <= 145; lon += 2) seg.push(pr(lon, lat).join(",")); d += "M" + seg.join("L"); }
  return `<path class="grat" d="${d}"/>`;
}
const lab = (cls, n, lon, lat) => { const [x, y] = pr(lon, lat); return `<g transform="translate(${x} ${y})"><g class="ps"><text class="${cls} zh" text-anchor="middle">${esc(n[0])}</text><text class="${cls} en" text-anchor="middle">${esc(n[1])}</text></g></g>`; };
const tipAttrs = (h, t) => ` tabindex="0" data-hz="${esc(h[0])}" data-he="${esc(h[1])}" data-tz="${esc(t[0])}" data-te="${esc(t[1])}"`;

function routeSvg(r) {
  const k = r.k || "march";
  const marker = k === "flow" ? `fl-${r.f}` : k === "desc" ? "ah-desc" : `ah-${r.f}`;
  return `<path class="rt k-${k} c-${r.f}${r.dash ? " dash" : ""}" d="${smooth(r.pts)}" marker-end="url(#${marker})"/>`;
}
function placeSvg(pl, fam) {
  const [x, y] = pr(...pl.ll);
  const txt = (name, note, cls) => {
    let nx = 0, ny = 0, anchor = "middle", n2y;
    const s = pl.s;
    if (s === "r") { nx = 9; anchor = "start"; ny = note ? -1 : 4; n2y = 13; }
    else if (s === "l") { nx = -9; anchor = "end"; ny = note ? -1 : 4; n2y = 13; }
    else if (s === "t") { ny = note ? -21 : -10; n2y = -9; }
    else { ny = 18; n2y = 31; }
    return `<text x="${nx}" y="${ny}" text-anchor="${anchor}" class="pn ${cls}">${esc(name)}</text>` + (note ? `<text x="${nx}" y="${n2y}" text-anchor="${anchor}" class="pnote ${cls}">${esc(note)}</text>` : "");
  };
  const mark = pl.b ? `<path class="bt" d="M-4.2,-4.2L4.2,4.2M4.2,-4.2L-4.2,4.2"/>` : `<circle r="3.6" class="dot c-${fam}"/>`;
  const hasTip = pl.tip[0] || pl.tip[1];
  const head = [pl.n[0] + (pl.note[0] ? " · " + pl.note[0] : ""), pl.n[1] + (pl.note[1] ? " · " + pl.note[1] : "")];
  return `<g class="pl${pl.b ? " is-b" : ""}" transform="translate(${x} ${y})"${hasTip ? tipAttrs(head, pl.tip) : ""}><g class="ps"><circle r="12" class="hit"/>${mark}${txt(pl.n[0], pl.note[0], "zh")}${txt(pl.n[1], pl.note[1], "en")}</g></g>`;
}
function politySvg(p) {
  const [x, y] = pr(...p.lab);
  const head = [`${p.n[0]}（${p.era[0]}）`, `${p.n[1]} (${p.era[1]})`];
  return `<g class="pol c-${p.f}${p.ghost ? " ghost" : ""}"${tipAttrs(head, p.tip)}><path d="${blob(p.pts)}"/>` +
    `<g transform="translate(${x} ${y})"><g class="ps"><text class="poln zh" text-anchor="middle">${esc(p.n[0])}</text><text class="poln en" text-anchor="middle">${esc(p.n[1])}</text>` +
    `<text class="pole zh" y="13" text-anchor="middle">${esc(p.era[0])}</text><text class="pole en" y="13" text-anchor="middle">${esc(p.era[1])}</text></g></g></g>`;
}
function tabGroup(t, hidden) {
  const pols = (t.polities || []).map(politySvg).join("");
  return `<g class="ch" data-ch="${t.id}"${hidden ? " hidden" : ""}><g class="pols">${pols}</g>${t.routes.map(routeSvg).join("")}${t.places.map((p) => placeSvg(p, t.fam)).join("")}</g>`;
}
const RATIO = W / H;
function tabVB(t, opt = {}) {
  if (t.box) { const [a, b, c, d] = t.box; t = { box0: true, routes: [{ pts: [[a, b], [c, d], [a, d], [c, b], [(a + c) / 2, b], [(a + c) / 2, d]] }], places: [], polities: [] }; opt = {}; }
  const pts = [...t.routes.flatMap((r) => r.pts), ...t.places.map((p) => p.ll), ...(opt.pol ? (t.polities || []).flatMap((p) => p.pts) : (t.polities || []).map((p) => p.lab))].map(([a, b]) => pr(a, b));
  if (!pts.length) return [0, 0, W, H];
  const px = t.box0 ? 0 : 80, py = t.box0 ? 0 : 45;
  const x0 = Math.min(...pts.map((p) => p[0])) - px, x1 = Math.max(...pts.map((p) => p[0])) + px;
  const y0 = Math.min(...pts.map((p) => p[1])) - py, y1 = Math.max(...pts.map((p) => p[1])) + py;
  let w = Math.max(x1 - x0, 320), h = y1 - y0;
  if (w / h < RATIO) w = h * RATIO; else h = w / RATIO;
  if (w > W) { w = W; h = H; }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const x = Math.min(Math.max(cx - w / 2, 0), W - w), y = Math.min(Math.max(cy - h / 2, 0), H - h);
  return [x, y, w, h].map((v) => +v.toFixed(1));
}
function mapSvg(id, tabs, opts = {}) {
  const rivers = RIVERS.map(([n, pts, l]) => `<path class="river" d="${smooth(pts)}"/>` + (l ? lab("rlab", n, ...l) : "")).join("");
  const seas = SEAS.map(([n, lo, la]) => lab("sea-lab", n, lo, la)).join("");
  let extra = "";
  if (opts.overview) {
    const regions = REGIONS.map(([n, lo, la]) => lab("reg-lab", n, lo, la)).join("");
    extra = `<g class="ov-only">${regions}${lab("wall-lab", ["长城（明代走向示意）", "Great Wall (Ming line, schematic)"], 102.5, 36.6)}</g>` +
      `<g class="ch" data-ch="all">${tabs.flatMap((c) => c.routes).map(routeSvg).join("")}</g>`;
  }
  const groups = tabs.map((t, i) => tabGroup(t, opts.overview || i > 0)).join("");
  return `<svg id="${id}" class="mapsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label || "")}">
<defs><clipPath id="clip-${id}"><rect width="${W}" height="${H}"/></clipPath></defs>
<g clip-path="url(#clip-${id})">
<rect class="sea" width="${W}" height="${H}"/>
${SITE ? `<use href="#steppe-land" class="land"/>` : `<path class="land" d=""/>
<g class="fallback"><rect class="fb-land" width="${W}" height="${H}"/>${FB_WATER.map((w) => `<path class="water" d="${poly(w)}"/>`).join("")}${FB_ISLANDS.map((w) => `<path class="fb-land" d="${poly(w)}"/>`).join("")}</g>`}
${graticule()}
<path class="water" d="${poly(ARAL)}"/><path class="water" d="${poly(BAIKAL)}"/>
${rivers}
<path class="wall" d="${smooth(WALL)}"/>
${seas}
${extra}
${groups}
</g></svg>`;
}
const MAPS = {
  main: { tabs: CHAPTERS, vbs: Object.fromEntries([["all", [0, 0, W, H]], ...CHAPTERS.map((c) => [c.id, tabVB(c)])]) },
  camp: { tabs: CAMPAIGNS, vbs: Object.fromEntries(CAMPAIGNS.map((c) => [c.id, tabVB(c)])) },
  leg: { tabs: LEGACY, vbs: Object.fromEntries(LEGACY.map((c) => [c.id, tabVB(c, { pol: true })])) }
};

// ---------- UI pieces ----------
const famChip = (f) => `style="--c:var(--${f})"`;
function chipsHtml(tabs, withAll) {
  const a = withAll ? [`<button type="button" class="chip" data-ch="all" aria-pressed="true">${B("总览", "Overview")}</button>`] : [];
  return a.concat(tabs.map((c, i) => `<button type="button" class="chip" data-ch="${c.id}" aria-pressed="${!withAll && i === 0}" ${famChip(c.fam)}><span class="sw"></span>${B(c.name[0], c.name[1])}<span class="chip-era">${B(c.era[0], c.era[1])}</span></button>`)).join("");
}
function legendHtml(kinds) {
  let h = ["tu", "mo", "tg", "st", "ie", "un"].map((k) => `<span class="lg" ${famChip(k)}><span class="lg-line"></span>${B(FAMX[k].name, FAMX[k].en)}</span>`).join("");
  h += `<span class="lg" ${famChip("sed")}><span class="lg-area"></span>${B("定居王朝（色块）", "Agrarian states (shaded)")}</span>`;
  h += `<span class="lg"><svg class="lg-sym" viewBox="-6 -6 12 12"><circle r="3.4"/></svg>${B("地点", "Place")}</span>`;
  h += `<span class="lg"><svg class="lg-sym" viewBox="-6 -6 12 12"><path d="M-4,-4L4,4M4,-4L-4,4"/></svg>${B("战役 / 围城", "Battle / siege")}</span>`;
  if (kinds.includes("dash")) h += `<span class="lg lg-dash"><span class="lg-line"></span>${B("存疑 / 推测路线", "Uncertain route")}</span>`;
  if (kinds.includes("flow")) h += `<span class="lg lg-flow"><span class="lg-line"></span>${B("人群迁徙 / 被迫迁徙", "People moving or displaced")}</span>`;
  if (kinds.includes("desc")) h += `<span class="lg lg-desc"><span class="lg-line"></span>${B("继承 / 吞并", "Succession / annexation")}</span>`;
  return h;
}
const stepsHtml = (steps) => `<ol class="steps">${steps.map(([y, t]) => `<li><span class="yr">${B(y[0], y[1])}</span><span>${B(t[0], t[1])}</span></li>`).join("")}</ol>`;
function mapBlock(key, svg, legendKinds, withAll, panels) {
  return `<div class="chips map-chips" data-map="${key}">${chipsHtml(MAPS[key].tabs, withAll)}</div>
  <div class="map-box" data-map="${key}">
    <div class="map-scroll">${svg}</div>
    <div class="tip" role="tooltip" hidden></div>
    <div class="map-foot"><div class="legend">${legendHtml(legendKinds)}</div>${SITE ? "" : `<span class="map-note" hidden>${B("精细底图未能加载，当前显示的是简化海岸线", "Detailed coastlines did not load; showing a simplified outline")}</span>`}<span class="map-hint">${B("悬停或点按地点、色块可看简介", "Hover or tap a place or shaded area for details")}</span></div>
  </div>
  <div class="map-panel" data-map="${key}" aria-live="polite">${panels}</div>`;
}
const chainHtml = CHAINS.map((c) => `<li><button type="button" class="chain-go" data-ch="${c.ch}">${Bh(c.zh.map(esc).join('<span class="ar">→</span>'), c.en.map(esc).join('<span class="ar">→</span>'))}</button></li>`).join("");
const mainPanels = `<div class="cp" data-ch="all">
  <p class="cp-lede">${B("总览叠加了全部路线。颜色代表语言归属，虚线表示路线或族源关系仍有争议。选一个主题，可以看到当时的主要政权、关键地点和逐年经过。", "The overview shows every route at once. Colour marks language family; dashed lines are uncertain. Pick a topic to see the main states of the time, key places and events year by year.")}</p>
  <div class="ov-grid">
    <div><h3 class="mini">${B("十个主题", "Ten topics")}</h3><ul class="ov-list">${CHAPTERS.map((c) => `<li><button type="button" class="ov-go" data-ch="${c.id}" ${famChip(c.fam)}><span class="sw"></span><span class="ov-n">${B(c.name[0], c.name[1])}</span><span class="mono ov-e">${B(c.era[0], c.era[1])}</span></button></li>`).join("")}</ul></div>
    <div><h3 class="mini">${B("连锁反应：一波推动下一波", "Chain reactions: one move sets off the next")}</h3><ul class="chains">${chainHtml}</ul></div>
  </div>
</div>` + CHAPTERS.map((c) => `<div class="cp" data-ch="${c.id}" hidden><p class="cp-lede">${B(c.lede[0], c.lede[1])}</p>${stepsHtml(c.steps)}</div>`).join("");
const flowCards = (flows) => flows.length ? `<h3 class="mini">${B("被卷入的人群", "Who was uprooted")}</h3><div class="flows">${flows.map(([nz, ne, tz, te, f]) => `<div class="flow-card" ${famChip(f)}><h4>${B(nz, ne)}</h4><p>${B(tz, te)}</p></div>`).join("")}</div>` : "";
const campPanels = CAMPAIGNS.map((c, i) => `<div class="cp" data-ch="${c.id}"${i ? " hidden" : ""}><p class="cp-lede">${B(c.lede[0], c.lede[1])}</p><div class="cp-cols"><div>${stepsHtml(c.steps)}</div>${c.flows.length ? `<div>${flowCards(c.flows)}</div>` : ""}</div></div>`).join("");
const legPanels = LEGACY.map((c, i) => `<div class="cp" data-ch="${c.id}"${i ? " hidden" : ""}><p class="cp-lede">${B(c.lede[0], c.lede[1])}</p>${stepsHtml(c.steps)}</div>`).join("");

// ---------- language tree ----------
function treeHtmlFor(fi) {
  const f = TREE[fi], en = TREE_EN[fi]; let k = 0;
  const node = (n) => {
    const [te, se] = en.nodes[k++];
    const fam = n.fam ? ` style="--c:var(--${n.fam})"` : "";
    const tag = n.k === "live" ? `<span class="tag live">${B("今天仍在使用", "living")}</span>` : n.k === "dead" ? `<span class="tag dead">${B("已消亡", "extinct")}</span>` : n.k === "hist" ? `<span class="tag hist">${B("历史人群", "historical")}</span>` : "";
    const head = `<div class="tn${n.k ? " k-" + n.k : ""}"${fam}><span class="tt">${B(n.t, te)}</span>${tag}${n.s ? `<span class="ts">${B(n.s, se)}</span>` : ""}</div>`;
    return `<li>${head}${n.c ? `<ul>${n.c.map(node).join("")}</ul>` : ""}</li>`;
  };
  const body = f.c.map(node).join("");
  if (k !== en.nodes.length) throw new Error(`tree mismatch ${fi}: ${k}/${en.nodes.length}`);
  return `<section class="fam-tree" style="--c:var(--${f.fam})"><header><h3>${B(f.root, en.root)}</h3><span class="mono">${FAMS[f.fam].en}</span></header><p class="fam-note">${B(f.note, en.note)}</p><ul class="tree">${body}</ul></section>`;
}
const treeHtml = TREE.map((_, i) => treeHtmlFor(i)).join("");

// ---------- timeline ----------
const T0 = -250, T1 = 1950;
const pct = (y) => ((y - T0) / (T1 - T0) * 100).toFixed(2);
const ticks = [-200, 0, 200, 400, 600, 800, 1000, 1200, 1400, 1600, 1800];
const tlz = (t) => t < 0 ? `前${-t}` : String(t), tle = (t) => t < 0 ? `${-t} BC` : String(t);
if (TIMELINE.length !== TIMELINE_EN.length) throw new Error("timeline mismatch");
const tlHtml = `<div class="tl" role="list">
<div class="tl-row tl-axis" aria-hidden="true"><div class="tl-lab"></div><div class="tl-track">${ticks.map((t) => `<span class="tick" style="left:${pct(t)}%">${B(tlz(t), tle(t))}</span>`).join("")}</div></div>
${TIMELINE.map(([l, a, b, f, note, faded], i) => {
  const [le, ne] = TIMELINE_EN[i];
  const pos = +pct(b) > 72 ? `right:calc(${(100 - pct(a)).toFixed(2)}% + 6px)` : `left:calc(${pct(b)}% + 6px)`;
  return `<div class="tl-row" role="listitem"><div class="tl-lab">${B(l, le)}</div><div class="tl-track">${ticks.map((t) => `<i class="grid" style="left:${pct(t)}%"></i>`).join("")}<span class="bar${faded ? " faded" : ""}" style="left:${pct(a)}%;width:${(pct(b) - pct(a)).toFixed(2)}%;--c:var(--${f})"></span><span class="bar-txt" style="${pos}">${B(`${tlz(a)}–${b}${note ? ` · ${note}` : ""}`, `${tle(a)}–${b}${ne ? ` · ${ne}` : ""}`)}</span></div></div>`;
}).join("")}
</div>`;

// ---------- people ----------
const nameOf = Object.fromEntries(PEOPLE.map((p) => [p.id, [p.zh, PEOPLE_EN[p.id].name]]));
const peopleHtml = PEOPLE.map((p) => {
  const e = PEOPLE_EN[p.id];
  if (!e || e.body.length !== p.body.length) throw new Error("people mismatch " + p.id);
  return `<article class="pcard" id="${p.id}" data-fam="${p.fam}" style="--c:var(--${p.fam})">
  <header><div><h3>${B(p.zh, e.name)}</h3><span class="sub">${Bh(`<span class="mono">${esc(p.en)}</span>`, `<span class="cjk">${esc(p.zh)}</span>`)}</span></div><span class="fam-chip">${B(FAMS[p.fam].name, FAMS[p.fam].en)}</span></header>
  <dl class="meta"><div><dt>${B("年代", "Era")}</dt><dd>${B(p.era, e.era)}</dd></div><div><dt>${B("地域", "Region")}</dt><dd>${B(p.region, e.region)}</dd></div></dl>
  ${p.body.map((t, i) => Bd(esc(t), esc(e.body[i]), "p")).join("")}
  <footer>${p.rel.map((r) => `<a href="#${r}">${B(...nameOf[r])}</a>`).join("")}${p.map ? `<button type="button" class="to-map" data-ch="${p.map}">${B("在地图上看 →", "Show on map →")}</button>` : ""}</footer>
</article>`;
}).join("");

// ---------- glossary ----------
if (GLOSS.length !== GLOSS_EN.length) throw new Error(`gloss mismatch ${GLOSS.length}/${GLOSS_EN.length}`);
const cats = [...new Set(GLOSS.map((g) => g[2]))];
const glossHtml = GLOSS.map(([t, o, c, d], i) => {
  const [te, de] = GLOSS_EN[i];
  return `<div class="g-item" data-cat="${c}" data-q="${esc((t + o + d + te + de).toLowerCase())}"><dt>${Bh(`<span class="g-t">${esc(t)}</span>${o ? `<span class="mono g-o">${esc(o)}</span>` : ""}`, `<span class="g-t">${esc(te)}</span><span class="g-o cjk">${esc(t)}</span>`)}<span class="g-c">${B(c, CAT_EN[c])}</span></dt><dd>${B(d, de)}</dd></div>`;
}).join("");
const catFilter = [`<button type="button" class="chip" data-cat="all" aria-pressed="true">${B("全部", "All")}</button>`, ...cats.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="false">${B(c, CAT_EN[c])}</button>`)].join("");
const famFilter = [`<button type="button" class="chip" data-fam="all" aria-pressed="true">${B("全部", "All")}</button>`, ...["tu", "mo", "tg", "st", "un"].map((k) => `<button type="button" class="chip" data-fam="${k}" aria-pressed="false" ${famChip(k)}><span class="sw"></span>${B(FAMS[k].name, FAMS[k].en)}</button>`)].join("");

// ---------- page ----------
const SECTION = (id, eyebrow, title, desc, inner) => `<section class="band" id="${id}"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">${B(...eyebrow)}</span><h2>${B(...title)}</h2>${desc ? `<p>${B(...desc)}</p>` : ""}</div>
  ${inner}
</div></section>`;
const markers = ["tu", "mo", "tg", "st", "un", "ie", "sed"].map((f) => `<marker id="ah-${f}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1,1 L8,5 L1,9 Z" style="fill:var(--${f})"/></marker><marker id="fl-${f}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1,1 L8,5 L1,9" style="fill:none;stroke:var(--${f});stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/></marker>`).join("") +
  `<marker id="ah-desc" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1,1 L8,5 L1,9 Z" style="fill:var(--ink-3)"/></marker>`;

const L0 = SITE ? "en" : "zh";
const HEAD = SITE ? "" : `<title>草原民族图谱</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+Old+Turkic&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@600;900&family=Source+Sans+3:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,600;8..60,900&display=swap">
<style>${CSS}</style>
`;
const EARLY_LANG = `<script>(function(){var a=document.getElementById("app"),l=null;try{l=localStorage.getItem("steppe-lang");}catch(e){}if(location.hash==="#zh"||location.hash==="#en")l=location.hash.slice(1);if(l!=="zh"&&l!=="en")l=/^zh/i.test(navigator.language||"")?"zh":"en";a.setAttribute("data-lang",l);})();</script>`;
const html = `${HEAD}<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${markers}${SITE ? `<path id="steppe-land" fill-rule="evenodd" d="${LAND}"/>` : ""}</defs></svg>
<div id="app" data-lang="${L0}">${SITE ? EARLY_LANG : ""}
<div class="wrap">
${SITE ? `<div class="site-back"><a href="/">← Che (Percy) Liu</a></div>` : ""}<header class="hero">
  <div>
    <div class="kicker">Steppe peoples · ${B("匈奴 · 五胡 · 突厥 · 库曼 · 鞑靼 · 蒙古 · 契丹 · 女真", "Xiongnu · Five Hu · Turks · Cumans · Tatars · Mongols · Khitans · Jurchens")}</div>
    <h1>${B("草原民族图谱", "Peoples of the Steppe")}</h1>
    <p class="sub">${B("从匈奴到满洲，两千年里在欧亚草原上来来去去的这些名字，哪些是国家，哪些是部落，哪些是语言？它们从哪里来，又去了哪里，彼此之间又如何推动？", "From the Xiongnu to the Manchus: of the names that came and went on the Eurasian steppe over two thousand years, which were states, which were tribes, which were languages? Where did they come from, where did they go, and how did each push the next?")}</p>
  </div>
  <div class="rune" aria-label="Old Turkic script: Türük">
    <div class="glyph" lang="otk">𐱅𐰇𐰼𐰜</div>
    <p class="cap">${B("古突厥文 TÜRK，即“突厥”。8世纪鄂尔浑碑铭的写法，自右向左读。", "TÜRK in the Old Turkic script of the 8th-century Orkhon inscriptions, read right to left.")}</p>
  </div>
</header>
<nav class="toc" aria-label="Contents">
  <a href="#answers">${B("两个问题", "Two questions")}</a><a href="#tree">${B("语言谱系", "Languages")}</a><a href="#map">${B("迁徙地图", "Migration map")}</a><a href="#campaigns">${B("蒙古西征", "Mongol campaigns")}</a><a href="#khanates">${B("四大汗国", "The khanates")}</a><a href="#timeline">${B("时间轴", "Timeline")}</a><a href="#peoples">${B("民族详解", "Peoples")}</a><a href="#glossary">${B("名词词典", "Glossary")}</a>
  <span class="lang" role="group" aria-label="Language"><button type="button" data-lang="zh" aria-pressed="${L0 === "zh"}">中文</button><button type="button" data-lang="en" aria-pressed="${L0 === "en"}">EN</button></span>
</nav>
</div>

${SECTION("answers", ["先回答两个问题", "Two questions first"], ["匈奴是统称吗？辽、金、元是谁建的？", "Was 'Xiongnu' a general name? Who founded the Liao, Jin and Yuan?"], null, Bd(ANSWERS_ZH, ANSWERS_EN))}

${SECTION("tree", ["语言谱系", "Language families"], ["四个语言家族，从古到今", "Four language families, past to present"], ["每个家族从上往下读：先是历史上的人群和古语言，再往下是今天仍在使用的语言。", "Read each family from top to bottom: historical peoples and old languages first, then the languages spoken today."],
  `<div class="trees">${treeHtml}</div>${Bd(ALTAIC[0], ALTAIC[1], "p", "altaic")}`)}

${SECTION("map", ["迁徙地图", "Migration map"], ["他们从哪里来，又到哪里去", "Where they came from, and where they went"], ["选择一个主题查看路线、当时的主要政权（色块）和关键地点；悬停或点按可以看简介。海岸线为今天的轮廓。", "Pick a topic to see routes, the main states of the time (shaded) and key places; hover or tap for details. Coastlines are modern."],
  mapBlock("main", mapSvg("map-main", CHAPTERS, { overview: true, label: "Steppe migration map" }), ["dash"], true, mainPanels))}

${SECTION("campaigns", ["蒙古西征", "The Mongol campaigns west"], ["三次西征，以及被它推动的人", "Three campaigns, and the people they set moving"], null,
  Bd(CAMP_INTRO[0], CAMP_INTRO[1], "div", "intro") + mapBlock("camp", mapSvg("map-camp", CAMPAIGNS, { label: "Mongol western campaigns" }), ["flow"], false, campPanels))}

${SECTION("khanates", ["四大汗国", "The Mongol khanates"], ["四大汗国留下了什么", "What the khanates left behind"], null,
  Bd(LEG_INTRO[0], LEG_INTRO[1], "div", "intro") + mapBlock("leg", mapSvg("map-leg", LEGACY, { label: "The Mongol khanates and their successors" }), ["flow", "desc"], false, legPanels))}

${SECTION("timeline", ["时间轴", "Timeline"], ["两千年里的先来后到", "Two thousand years in order"], ["条带颜色代表语言归属，浅色条带表示前一政权的延续或分支。", "Bar colour shows language family; pale bars are continuations or branches of the state above."],
  `<div class="tl-scroll">${tlHtml}</div>`)}

${SECTION("peoples", ["民族详解", "The peoples"], ["十七组民族的来龙去脉", "Seventeen peoples in detail"], ["按语言家族筛选。卡片底部的链接可以跳到相关民族，或者直接打开对应的迁徙地图。", "Filter by language family. Links at the foot of each card jump to related peoples or to the matching map."],
  `<div class="filters chips" id="fam-filter">${famFilter}</div><div class="pgrid">${peopleHtml}</div>`)}

${SECTION("glossary", ["名词词典", "Glossary"], ["读史时会遇到的词", "Words you will meet in the sources"], ["族称、称号、制度、文字和事件。可以按类别筛选，也可以直接搜索。", "Peoples, titles, institutions, scripts and events. Filter by category or search."],
  `<div class="filters"><input type="search" id="g-search" class="search" placeholder="搜索，例如：可汗、horde、钦察" aria-label="Search the glossary"><div class="chips" id="cat-filter">${catFilter}</div></div>
  <dl class="gloss">${glossHtml}</dl><p class="empty" id="g-empty" hidden>${B("没有找到匹配的词条，换个关键词试试。", "No matching entries. Try another word.")}</p>`)}

<div class="wrap"><footer class="page">${B("年代多为学界通行的约数；语言归属标注“很可能”“或属”的地方，表示仍有争议。地图上的色块只表示政权的大致范围，路线为示意，不代表精确的边界和行军路径。", "Dates are the usual approximate ones; 'probably' and 'possibly' mark disputed language assignments. Shaded areas show rough extents only, and routes are schematic, not exact borders or lines of march.")}${SITE ? " " + B("海岸线数据：Natural Earth（公有领域）。", "Coastlines: Natural Earth (public domain).") : ""}</footer></div>
</div>

${SITE ? "" : `<script>window.echarts={registerMap:function(n,g){if(n==="world")window.__worldGeo=g;}};</script>
<script src="https://cdn.jsdelivr.net/npm/echarts@4.9.0/map/js/world.js"></script>
`}<script>
(function(){
${PROJ_SRC}
var S=${S},TX=${TX},TY=${TY},W=${W},H=${H};
var VBS=${JSON.stringify(Object.fromEntries(Object.entries(MAPS).map(([k, v]) => [k, v.vbs])))};
var app=document.getElementById("app");
${SITE ? "" : `function P(lon,lat){var r=rawProj(lon,lat);return [r[0]*S+TX,-r[1]*S+TY];}
function decode(str,off,scale){var out=[],px=off[0],py=off[1];for(var i=0;i<str.length;i+=2){var x=str.charCodeAt(i)-64,y=str.charCodeAt(i+1)-64;x=(x>>1)^(-(x&1));y=(y>>1)^(-(y&1));x+=px;y+=py;px=x;py=y;out.push([x/scale,y/scale]);}return out;}
function ringPath(ring){var mnx=999,mxx=-999,mny=999,mxy=-999;for(var i=0;i<ring.length;i++){var p=ring[i];if(p[0]<-35)return "";if(p[0]<mnx)mnx=p[0];if(p[0]>mxx)mxx=p[0];if(p[1]<mny)mny=p[1];if(p[1]>mxy)mxy=p[1];}
  if(mxx<-25||mnx>170||mxy<0||mny>85)return "";var s="";for(var j=0;j<ring.length;j++){var q=P(ring[j][0],ring[j][1]);s+=(j?"L":"M")+q[0].toFixed(1)+","+q[1].toFixed(1);}return s+"Z";}
(function drawLand(){
  var g=window.__worldGeo,d="";
  if(g&&g.features){var scale=g.UTF8Scale||1024;
    try{g.features.forEach(function(f){var geo=f.geometry;if(!geo)return;
      var polys=geo.type==="Polygon"?[[geo.coordinates,geo.encodeOffsets]]:geo.type==="MultiPolygon"?geo.coordinates.map(function(c,i){return [c,geo.encodeOffsets[i]];}):[];
      polys.forEach(function(pp){pp[0].forEach(function(r,k){var ring=g.UTF8Encoding?decode(r,pp[1][k],scale):r;d+=ringPath(ring);});});});
    }catch(e){d="";}}
  if(!d){document.querySelectorAll(".map-note").forEach(function(n){n.hidden=false;});return;}
  document.querySelectorAll(".land").forEach(function(p){p.setAttribute("d",d);});
  document.querySelectorAll(".fallback").forEach(function(f){f.remove();});
})();
`}
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var lang="${L0}";
function MapCtl(key){
  var box=document.querySelector('.map-box[data-map="'+key+'"]'),svg=box.querySelector("svg"),tip=box.querySelector(".tip");
  var chips=document.querySelector('.map-chips[data-map="'+key+'"]'),panel=document.querySelector('.map-panel[data-map="'+key+'"]');
  var vbs=VBS[key],cur=[0,0,W,H],tw=0,pinned=null;
  function applyVB(v){svg.setAttribute("viewBox",v.map(function(n){return n.toFixed(1);}).join(" "));svg.style.setProperty("--ik",(v[2]/W).toFixed(4));cur=v;}
  function zoomTo(id,instant){var to=vbs[id]||[0,0,W,H],from=cur.slice();cancelAnimationFrame(tw);if(reduce||instant){applyVB(to.slice());return;}
    var t0=performance.now(),D=750;function step(t){var k=Math.min(1,(t-t0)/D);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;applyVB(from.map(function(a,i){return a+(to[i]-a)*k;}));if(k<1)tw=requestAnimationFrame(step);}tw=requestAnimationFrame(step);}
  function fadeIn(el,d){el.style.transition="none";el.style.opacity="0";requestAnimationFrame(function(){requestAnimationFrame(function(){el.style.transition="opacity .7s ease "+d+"s";el.style.opacity="1";});});}
  function animate(g){if(reduce||!g)return;
    g.querySelectorAll(".rt").forEach(function(p,i){var d=Math.min(i*0.1,0.6);
      if(p.classList.contains("dash")||!p.classList.contains("k-march")){fadeIn(p,d);return;}
      var L=p.getTotalLength();p.style.transition="none";p.style.strokeDasharray=L;p.style.strokeDashoffset=L;
      requestAnimationFrame(function(){requestAnimationFrame(function(){p.style.transition="stroke-dashoffset 1.1s ease "+d+"s";p.style.strokeDashoffset="0";});});});
    g.querySelectorAll(".pl,.pol").forEach(function(el,i){fadeIn(el,0.2+Math.min(i*0.04,0.6));});}
  function hideTip(){tip.hidden=true;pinned=null;}
  function set(id,scroll,instant){
    hideTip();zoomTo(id,instant);svg.setAttribute("data-active",id);
    svg.querySelectorAll(".ch").forEach(function(g){g.toggleAttribute("hidden",g.getAttribute("data-ch")!==id);});
    panel.querySelectorAll(".cp").forEach(function(p){p.hidden=p.getAttribute("data-ch")!==id;});
    chips.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c.getAttribute("data-ch")===id?"true":"false");});
    if(!instant)animate(svg.querySelector('.ch[data-ch="'+id+'"]'));
    var sc=box.querySelector(".map-scroll");if(sc.scrollWidth>sc.clientWidth)sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;
    if(scroll)box.closest("section").scrollIntoView({behavior:reduce?"auto":"smooth"});
  }
  chips.addEventListener("click",function(e){var b=e.target.closest(".chip");if(b)set(b.getAttribute("data-ch"));});
  panel.addEventListener("click",function(e){var b=e.target.closest(".ov-go,.chain-go");if(b)set(b.getAttribute("data-ch"));});
  function showTip(el,x,y){var h=el.getAttribute(lang==="zh"?"data-hz":"data-he"),t=el.getAttribute(lang==="zh"?"data-tz":"data-te");
    tip.textContent="";var s=document.createElement("strong");s.textContent=h;tip.appendChild(s);if(t){var p=document.createElement("span");p.textContent=t;tip.appendChild(p);}
    tip.hidden=false;var br=box.getBoundingClientRect(),w=tip.offsetWidth,hh=tip.offsetHeight;
    var lx=x-br.left+14,ly=y-br.top+14;if(lx+w>br.width-8)lx=x-br.left-w-14;if(lx<8)lx=8;if(ly+hh>br.height-8)ly=y-br.top-hh-14;if(ly<8)ly=8;
    tip.style.left=lx+"px";tip.style.top=ly+"px";}
  svg.addEventListener("pointermove",function(e){if(e.pointerType==="touch"||pinned)return;var el=e.target.closest("[data-hz]");if(el)showTip(el,e.clientX,e.clientY);else tip.hidden=true;});
  svg.addEventListener("pointerleave",function(){if(!pinned)tip.hidden=true;});
  svg.addEventListener("click",function(e){var el=e.target.closest("[data-hz]");if(!el||pinned===el){hideTip();return;}pinned=null;showTip(el,e.clientX,e.clientY);pinned=el;});
  svg.addEventListener("focusin",function(e){var el=e.target.closest("[data-hz]");if(!el)return;var r=el.getBoundingClientRect();showTip(el,r.left+Math.min(r.width/2,40),r.top+Math.min(r.height/2,40));});
  svg.addEventListener("focusout",function(){if(!pinned)tip.hidden=true;});
  box.querySelector(".map-scroll").addEventListener("scroll",hideTip,{passive:true});
  return {set:set,hide:hideTip};
}
var maps={main:MapCtl("main"),camp:MapCtl("camp"),leg:MapCtl("leg")};
maps.main.set("all",false,true);maps.camp.set("${CAMPAIGNS[0].id}",false,true);maps.leg.set("${LEGACY[0].id}",false,true);
document.querySelectorAll(".to-map").forEach(function(b){b.addEventListener("click",function(){maps.main.set(b.getAttribute("data-ch"),true);});});

document.getElementById("fam-filter").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;var f=b.getAttribute("data-fam");
  this.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
  document.querySelectorAll(".pcard").forEach(function(c){c.hidden=!(f==="all"||c.getAttribute("data-fam")===f);});});
document.addEventListener("click",function(e){var a=e.target.closest(".pcard footer a");if(!a)return;var t=document.querySelector(a.getAttribute("href"));if(t&&t.hidden){document.querySelector('#fam-filter .chip[data-fam="all"]').click();}});
var cat="all",q="";
function filterGloss(){var n=0;document.querySelectorAll(".g-item").forEach(function(it){var ok=(cat==="all"||it.getAttribute("data-cat")===cat)&&(!q||it.getAttribute("data-q").indexOf(q)>=0);it.hidden=!ok;if(ok)n++;});document.getElementById("g-empty").hidden=n>0;}
document.getElementById("cat-filter").addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;cat=b.getAttribute("data-cat");this.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});filterGloss();});
var search=document.getElementById("g-search");
search.addEventListener("input",function(){q=this.value.trim().toLowerCase();filterGloss();});
function setLang(l,save){lang=l;app.setAttribute("data-lang",l);document.documentElement.lang=l==="zh"?"${SITE ? "zh-CN" : "zh-Hans"}":"en";
  document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lang")===l?"true":"false");});
  search.placeholder=l==="zh"?"搜索，例如：可汗、horde、钦察":"Search, e.g. khagan, horde, Kipchak";
  document.title=l==="zh"?"草原民族图谱${SITE ? " — Percy Liu" : ""}":"Peoples of the Steppe${SITE ? " — Percy Liu" : ""}";
  Object.keys(maps).forEach(function(k){maps[k].hide();});
  if(save){try{localStorage.setItem("steppe-lang",l);}catch(e){}}}
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"),true);});});
${SITE ? `var init=app.getAttribute("data-lang")==="zh"?"zh":"en";` : `var init="zh";try{var sv=localStorage.getItem("steppe-lang");if(sv==="en"||sv==="zh")init=sv;}catch(e){}
if(location.hash==="#en")init="en";else if(location.hash==="#zh")init="zh";`}
setLang(init,false);
})();
</script>
`;
if (SITE) {
  const siteCss = CSS
    .replace('--f-display:"Noto Serif SC","Songti SC","SimSun",serif;', '--f-display:"Noto Serif SC Variable","Songti SC","SimSun",serif;')
    .replace('--f-body:"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif;', '--f-body:"Noto Sans SC Variable","PingFang SC","Microsoft YaHei",sans-serif;')
    .replace('--f-display:"Source Serif 4","Noto Serif SC",Georgia,serif;--f-body:"Source Sans 3","Noto Sans SC",system-ui,sans-serif', '--f-display:"Source Serif 4 Variable","Noto Serif SC Variable",Georgia,serif;--f-body:"IBM Plex Sans Variable","Noto Sans SC Variable",sans-serif')
    .replace('.cjk{font-family:"Noto Sans SC",sans-serif;', '.cjk{font-family:"Noto Sans SC Variable",sans-serif;')
    + `.site-back{padding-top:1.1rem;font-size:.85rem}
.site-back a{color:var(--ink-3);text-decoration:none;font-family:var(--f-mono);letter-spacing:.02em}
.site-back a:hover{color:var(--accent)}
.hero{padding-top:clamp(1.5rem,5vw,3.5rem)}
`;
  for (const needle of ['"Noto Serif SC Variable","Songti SC"', '"IBM Plex Sans Variable"', '.cjk{font-family:"Noto Sans SC Variable"']) {
    if (!siteCss.includes(needle)) throw new Error("site font swap failed: " + needle);
  }
  if (/googleapis|jsdelivr|echarts/.test(html)) throw new Error("site build still references a third-party host");
  mkdirSync(OUT, { recursive: true });
  writeFileSync(`${OUT}/body.html`, html.trim() + "\n");
  writeFileSync(`${OUT}/steppe.css`, siteCss.trim() + "\n");
} else {
  writeFileSync("index.html", html);
}
console.log("ok", (html.length / 1024).toFixed(0) + "KB", "H", H);
console.log("camp", JSON.stringify(MAPS.camp.vbs));
console.log("leg", JSON.stringify(MAPS.leg.vbs));
