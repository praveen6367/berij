/**
 * Compiles src/components/ascent/world.json into terrain.generated.json.
 * Build-time only (d3-contour is a devDependency), following isostate's
 * authoring → compiled data → light runtime split. Deterministic: same input,
 * same output, so server and client render identical SVG.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { contours } from "d3-contour";

const dir = new URL("../src/components/ascent/", import.meta.url);
const W = JSON.parse(readFileSync(new URL("world.json", dir), "utf8"));
const [WW, WH] = W.size;
const C = W.cell;
const PAD = 160; // grid extends beyond the map so contour rings close off-canvas

// ---------- height model ----------
function hash(i, j, s) {
  let h = (i * 374761393 + j * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
const fade = (t) => t * t * (3 - 2 * t);
function vnoise(x, y, s) {
  const i = Math.floor(x), j = Math.floor(y), fx = fade(x - i), fy = fade(y - j);
  const a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
function noise(x, y) {
  const { seed, amp, scale, octaves } = W.noise;
  let v = 0, f = 1 / scale, a = 1, n = 0;
  for (let o = 0; o < octaves; o++) { v += a * (vnoise(x * f, y * f, seed + o) - 0.5); n += a; a *= 0.5; f *= 2; }
  return (v / n) * 2 * amp;
}
const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
// Domain warp: bends every landform so contours read as surveyed ground,
// not concentric ellipses.
function warp(x, y) {
  const s = W.noise.scale * 1.6, a = W.noise.warp;
  return [x + a * (vnoise(x / s, y / s, 91) - 0.5) * 2, y + a * (vnoise(x / s + 7.3, y / s - 2.1, 92) - 0.5) * 2];
}
function height(x0, y0) {
  const [x, y] = warp(x0, y0);
  let h = 0;
  for (const k of W.hills) { const dx = (x - k.x) / k.rx, dy = (y - k.y) / k.ry; const q = dx * dx + dy * dy; h += k.h * Math.exp(-Math.pow(q, k.p || 1)); }
  const m = W.mesa, dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  let diff = Math.abs(((ang - m.steepDir + 540) % 360) - 180);
  const width = m.steepWidth + (m.softWidth - m.steepWidth) * smooth(15, 100, diff);
  h += m.h * (1 - smooth(m.r, m.r + width, d)) + 0.04 * Math.max(0, 1 - d / m.r);
  return h + noise(x, y);
}

// ---------- contours ----------
const nx = Math.ceil((WW + 2 * PAD) / C), ny = Math.ceil((WH + 2 * PAD) / C);
const values = new Float64Array(nx * ny);
for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) values[j * nx + i] = height(i * C - PAD, j * C - PAD);
const { from, step, index } = W.levels;
const thresholds = [];
for (let t = from; t < 1.2; t += step) thresholds.push(+t.toFixed(4));
const r1 = (v) => Math.round(v * 10) / 10;
const ringD = (ring) => "M" + ring.map(([gx, gy]) => `${r1(gx * C - PAD)} ${r1(gy * C - PAD)}`).join("L") + "Z";
const contourSet = contours().size([nx, ny]).thresholds(thresholds)(values)
  .filter((c) => c.coordinates.length)
  .map((c, k) => ({
    level: c.value,
    index: (k + 1) % index === 0,
    d: c.coordinates.flatMap((poly) => poly.filter((ring) => ring.length > 6).map(ringD)).join(""),
  }))
  .filter((c) => c.d);

// ---------- hachures (steep ground only) ----------
const grad = (x, y) => { const e = 2; return [(height(x + e, y) - height(x - e, y)) / (2 * e), (height(x, y + e) - height(x, y - e)) / (2 * e)]; };
let hach = "";
for (let y = W.mesa.y - 330; y < W.mesa.y + 330; y += 11) {
  for (let x = W.mesa.x - 330; x < W.mesa.x + 330; x += 11) {
    const jx = x + (hash(x, y, 3) - 0.5) * 8, jy = y + (hash(x, y, 4) - 0.5) * 8;
    const [gx, gy] = grad(jx, jy), g = Math.hypot(gx, gy);
    if (g < 0.0045) continue;
    const L = Math.min(26, 7 + g * 1400);
    hach += `M${r1(jx)} ${r1(jy)}l${r1((-gx / g) * L)} ${r1((-gy / g) * L)}`;
  }
}

// ---------- routes (Catmull-Rom → cubic Bézier) ----------
function bezierSegs(pts) {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    segs.push([p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2]);
  }
  return segs;
}
const bez = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); };
function route(pts) {
  const segs = bezierSegs(pts);
  const d = "M" + pts[0].join(" ") + segs.map(([, b, c, e]) => `C${b.map(r1).join(" ")} ${c.map(r1).join(" ")} ${e.join(" ")}`).join("");
  const samples = []; const nodeAt = [0]; let len = 0, prev = pts[0];
  segs.forEach((s) => { for (let k = 1; k <= 40; k++) { const p = bez(s, k / 40); len += Math.hypot(p[0] - prev[0], p[1] - prev[1]); samples.push({ p, len }); prev = p; } nodeAt.push(len); });
  return { d, samples, nodeAt, len };
}
const routes = Object.fromEntries(Object.entries(W.routes).map(([k, pts]) => [k, route(pts)]));

// Elevation profile: arc length → months. Theory runs from the trailhead to
// the theory camp (node `theoryUntil`); practical runs from there to the end.
function profile(key) {
  const r = routes[key], p = W.programs[key], split = r.nodeAt[p.theoryUntil];
  const out = [[0, +height(...W.routes[key][0]).toFixed(3)]];
  r.samples.filter((_, i) => i % 6 === 5).forEach(({ p: pt, len }) => {
    const m = len <= split ? (len / split) * p.theoryMonths : p.theoryMonths + ((len - split) / (r.len - split)) * (p.months - p.theoryMonths);
    out.push([+m.toFixed(3), +height(pt[0], pt[1]).toFixed(3)]);
  });
  return { months: p.months, theoryMonths: p.theoryMonths, points: out };
}

// Marker stops: fraction along the journey for each place on it.
const j = routes.journey;
const stops = Object.fromEntries(W.routes.journey.map((pt, i) => [i, +(j.nodeAt[i] / j.len).toFixed(4)]));
const placeStops = {};
for (const [k, pl] of Object.entries(W.places)) {
  const i = W.routes.journey.findIndex(([x, y]) => x === pl.x && y === pl.y);
  if (i >= 0) placeStops[k] = stops[i];
}

const out = {
  size: W.size,
  contours: contourSet,
  hachures: hach,
  routes: Object.fromEntries(Object.entries(routes).map(([k, r]) => [k, { d: r.d, length: Math.round(r.len) }])),
  profiles: { base: profile("base"), guided: profile("guided") },
  stops: placeStops,
  places: W.places,
  heights: Object.fromEntries(Object.entries(W.places).map(([k, p]) => [k, +height(p.x, p.y).toFixed(3)])),
};
writeFileSync(new URL("terrain.generated.json", dir), JSON.stringify(out));
// Small, client-safe outputs (the contour data stays server-side).
writeFileSync(new URL("stops.generated.json", dir), JSON.stringify(placeStops));
const g = routes.guided, lookIdx = W.routes.guided.findIndex(([x, y]) => x === W.places.lookout.x && y === W.places.lookout.y);
const alumIdx = W.routes.guided.findIndex(([x, y]) => x === W.places.alumni.x && y === W.places.alumni.y);
writeFileSync(new URL("profiles.generated.json", dir), JSON.stringify({ ...out.profiles, guidedFrom: { lookout: +(g.nodeAt[lookIdx] / g.len).toFixed(4), alumni: +(g.nodeAt[alumIdx] / g.len).toFixed(4) } }));
console.log(`contours ${contourSet.length} · bytes ${JSON.stringify(out).length} · hachure segs ${(hach.match(/M/g) || []).length}`);
console.log("stops", placeStops); console.log("heights", out.heights);

// Report: true local maximum near each named peak (for snapping places in world.json).
if (process.argv.includes("--peaks")) {
  for (const id of ["summit", "advisory", "funds", "insurance", "preipo", "shoulder"]) {
    const pl = W.places[id] || W.hills.find((k) => k.id === id);
    let [x, y] = [pl.x, pl.y];
    for (let it = 0; it < 400; it++) {
      let best = [x, y, height(x, y)];
      for (const [dx, dy] of [[6,0],[-6,0],[0,6],[0,-6],[4,4],[-4,4],[4,-4],[-4,-4]]) { const v = height(x + dx, y + dy); if (v > best[2]) best = [x + dx, y + dy, v]; }
      if (best[0] === x && best[1] === y) break; [x, y] = best;
    }
    console.log(id, "peak at", Math.round(x), Math.round(y), "h", height(x, y).toFixed(3));
  }
}
