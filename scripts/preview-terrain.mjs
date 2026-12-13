// Dev-only: renders terrain.generated.json to public/__preview/terrain.svg for visual review.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const T = JSON.parse(readFileSync(new URL("../src/components/ascent/terrain.generated.json", import.meta.url)));
const [w, h] = T.size;
const c = T.contours.map((k) => `<path d="${k.d}" fill="none" stroke="#0f3a28" stroke-opacity="${k.index ? 0.55 : 0.22}" stroke-width="${k.index ? 1.6 : 0.9}"/>`).join("");
const r = (k, s) => `<path d="${T.routes[k].d}" fill="none" ${s}/>`;
const pl = Object.entries(T.places).map(([k, p]) => `<circle cx="${p.x}" cy="${p.y}" r="7" fill="#f1b23a"/><text x="${p.x + 12}" y="${p.y + 5}" font-family="monospace" font-size="20">${p.label.replace("&","&amp;")}</text>`).join("");
mkdirSync(new URL("../public/__preview/", import.meta.url), { recursive: true });
writeFileSync(new URL("../public/__preview/terrain.svg", import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#f4f2ec"/>${c}<path d="${T.hachures}" stroke="#101813" stroke-width="1.2" stroke-opacity=".7"/>${r("guided", 'stroke="#101813" stroke-width="3" stroke-dasharray="10 8"')}${r("shortcut", 'stroke="#c0392b" stroke-width="3" stroke-dasharray="4 8"')}${pl}</svg>`);
