// Renders docs/reboot/storyboard-frames.svg: the real terrain with each scene's camera frame.
import { readFileSync, writeFileSync } from "node:fs";
const T = JSON.parse(readFileSync(new URL("../src/components/ascent/terrain.generated.json", import.meta.url)));
const W = JSON.parse(readFileSync(new URL("../src/components/ascent/world.json", import.meta.url)));
const esc = (s) => s.replace(/&/g, "&amp;");
const contours = T.contours.map((k) => `<path d="${k.d}" fill="none" stroke="#0f3a28" stroke-opacity="${k.index ? 0.4 : 0.15}" stroke-width="${k.index ? 2 : 1}"/>`).join("");
const frames = W.scenes.filter((s) => s.rect[2] < 3200).map((s) => {
  const [x, y, w, h] = s.rect;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#f1b23a" stroke-width="5" stroke-dasharray="18 10"/><rect x="${x}" y="${y - 52}" width="${36 + s.title.length * 17}" height="46" fill="#101813"/><text x="${x + 14}" y="${y - 20}" fill="#f4f2ec" font-family="monospace" font-size="26">${s.n} ${esc(s.title)}</text>`;
}).join("");
const places = Object.values(T.places).map((p) => `<circle cx="${p.x}" cy="${p.y}" r="8" fill="#101813"/><text x="${p.x + 14}" y="${p.y + 8}" font-family="monospace" font-size="22" fill="#101813">${esc(p.label)}</text>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3200 2000"><rect width="3200" height="2000" fill="#f4f2ec"/>${contours}<path d="${T.hachures}" stroke="#101813" stroke-opacity=".6" stroke-width="1.4"/><path d="${T.routes.journey.d}" fill="none" stroke="#2fbf3e" stroke-width="5"/><path d="${T.routes.shortcut.d}" fill="none" stroke="#101813" stroke-width="4" stroke-dasharray="14 12"/>${places}${frames}<text x="40" y="70" font-family="monospace" font-size="34" fill="#101813">BERIJ — THE ASCENT · STORYBOARD CAMERA FRAMES (scenes 0 and 7 frame the whole map)</text></svg>`;
writeFileSync(new URL("../docs/reboot/storyboard-frames.svg", import.meta.url), svg);
console.log("storyboard written", svg.length);
