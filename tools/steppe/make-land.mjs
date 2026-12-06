// Builds land-path.txt: Natural Earth 1:50m land (public domain, via world-atlas@2.0.2),
// projected with the page's Lambert conformal conic, clipped to the map frame and lightly simplified.
// Usage: node make-land.mjs <path to node_modules containing world-atlas and topojson-client>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { rawProj, fit, W } from "./proj.mjs";

const modules = path.resolve(process.argv[2] || "node_modules");
const req = createRequire(path.join(modules, "noop.js"));
const topojson = req("topojson-client");
const topo = JSON.parse(readFileSync(path.join(modules, "world-atlas/land-50m.json"), "utf8"));
const land = topojson.feature(topo, topo.objects.land);

const { S, TX, TY, H } = fit();
const project = ([lon, lat]) => { const [x, y] = rawProj(lon, lat); return [x * S + TX, -y * S + TY]; };
const M = 40;
const box = { x0: -M, y0: -M, x1: W + M, y1: H + M };

// Sutherland–Hodgman against the frame rectangle
function clip(ring) {
  const edges = [
    [(p) => p[0] >= box.x0, (a, b) => { const t = (box.x0 - a[0]) / (b[0] - a[0]); return [box.x0, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[0] <= box.x1, (a, b) => { const t = (box.x1 - a[0]) / (b[0] - a[0]); return [box.x1, a[1] + t * (b[1] - a[1])]; }],
    [(p) => p[1] >= box.y0, (a, b) => { const t = (box.y0 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), box.y0]; }],
    [(p) => p[1] <= box.y1, (a, b) => { const t = (box.y1 - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), box.y1]; }]
  ];
  let out = ring;
  for (const [inside, cut] of edges) {
    const input = out; out = [];
    if (!input.length) break;
    let prev = input[input.length - 1];
    for (const cur of input) {
      if (inside(cur)) { if (!inside(prev)) out.push(cut(prev, cur)); out.push(cur); }
      else if (inside(prev)) out.push(cut(prev, cur));
      prev = cur;
    }
  }
  return out;
}

let d = "", rings = 0, points = 0;
const polys = land.features.flatMap((f) => f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates);
for (const poly of polys) {
  for (const ring of poly) {
    const lons = ring.map((p) => p[0]);
    if (Math.max(...lons) < -25 || Math.min(...lons) > 175) continue; // Americas, Pacific
    const lats = ring.map((p) => p[1]);
    if (Math.max(...lats) < -10) continue; // Antarctica and the far south
    const c = clip(ring.map(project));
    if (c.length < 3) continue;
    const kept = [c[0]];
    for (let i = 1; i < c.length; i++) {
      const [px, py] = kept[kept.length - 1];
      if (Math.hypot(c[i][0] - px, c[i][1] - py) >= 0.6) kept.push(c[i]);
    }
    if (kept.length < 3) continue;
    const xs = kept.map((p) => p[0]), ys = kept.map((p) => p[1]);
    if (Math.max(...xs) - Math.min(...xs) < 1.2 && Math.max(...ys) - Math.min(...ys) < 1.2) continue;
    d += "M" + kept.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("L") + "Z";
    rings++; points += kept.length;
  }
}
writeFileSync("land-path.txt", d);
console.log(`land-path.txt: ${rings} rings, ${points} points, ${(d.length / 1024).toFixed(0)} KB, frame ${W}x${H}`);
