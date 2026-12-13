# Technical architecture

## 1. Stack decision
| Need | Choice | Why |
|---|---|---|
| Illustration | **SVG**, generated at build time | Cartography is line work. SVG is crisp, accessible to the DOM and server-rendered, and reads with JS off (wahaj-portfolio principle) |
| Terrain maths | **d3-contour** (ISC), build time only | Marching squares, battle-tested; it doesn't ship to the browser |
| Motion | **GSAP 3.13** + ScrollTrigger, DrawSVG, MotionPath, SplitText | Already in the project; MotionPath gives path sampling for the marker |
| Smooth scroll | **Lenis** (existing), on `gsap.ticker` | Native scroll stays intact: no hijack, anchors and keyboard work |
| 3D / WebGL | **None** | A 3D terrain was considered (R3F + displacement). It adds ~150 KB+ of JS, GPU cost on low-end Android, and loses crisp line work and DOM text. The map metaphor reads *better* flat, which is how maps are read |
| Canvas | None | No frame sequences; contours are cheaper as one static SVG layer |
| Rive / Lottie / Theatre / Motion | Not added | Would duplicate GSAP |

## 2. Files
```
scripts/build-terrain.mjs       world.json → terrain.generated.json (npm run terrain)
scripts/storyboard.mjs          renders docs/reboot/storyboard-frames.svg from the same data
src/components/ascent/
  world.json                    authoring: hills, mesa, routes, places, programmes
  terrain.generated.json        compiled: contour paths, hachures, routes, profiles, stops
  geometry.ts                   typed access, chapter waypoints, grid refs
  camera.ts                     framing maths + keyframe interpolation (pure functions)
  stage.tsx                     fixed stage: <svg> world, HTML pin layer, marker, lens
  camera-driver.tsx             one ScrollTrigger: scroll → camera + marker (+ altimeter)
  symbols.tsx                   glyph library
  profile.tsx                   elevation profile chart (SVG)
  chapters.tsx                  chapter sections + field sheets + per-chapter scene timelines
  altimeter.tsx, legend.tsx
  ascent.css
src/components/shared/          motion.ts, smooth-scroll.tsx, shell.tsx (moved from home/)
archive/round5-home/            previous homepage (excluded from tsc/eslint/build)
```

## 3. Camera
- The world is a `div.world` sized `3200k × 2000k` CSS px (k = 1 on desktop, 0.62 below 900px), containing one SVG with viewBox `0 0 3200 2000`.
- Camera state `{x, y, s}` maps a world point P to the screen as `P·s·k + (x, y)`, applied as `translate3d(x, y, 0) scale(s)` with origin 0 0.
- **s ≤ 1 always**, so the layer (with `will-change: transform`) rasterises once at full resolution and the camera only scales it *down*. The fly-through is compositor-only: no re-raster, no layout.
- **Framing:** `frame(rect, viewport, safeArea)` returns the `s` and translation that fit the rect inside the safe area (the viewport minus the field-sheet column; on mobile, the top 46%).
- **Pins** (labels, marker, signs, lens) are HTML elements outside the scaled layer, positioned each frame with `translate3d(Px·s·k + x, Py·s·k + y)`, so text stays crisp at every zoom level.

## 4. Scroll → world
- `camera-driver.tsx` measures every `[data-chapter]` on ScrollTrigger refresh and builds keyframes in this order: `(approachStart, prevWaypoint) → (approachEnd, waypoint) → (holdEnd, waypoint)`.
- One `ScrollTrigger({start: 0, end: "max", onUpdate})` interpolates camera and marker (eased with power2.inOut per approach).
- Because there's a single source of truth, jumping by anchor or reload lands in the correct state. This avoids the overlapping scrubbed-tween conflicts noted during planning.
- **Per-chapter scene timelines** (shortcut draw, lens, rope team, region boundaries) are separate scrubbed ScrollTriggers on each chapter's hold zone. They only touch their own elements.
- **Marker position:** `MotionPathPlugin.getPositionOnPath` (or `path.getPointAtLength`) on the journey path at fraction u. The walked trail uses `stroke-dashoffset` against `pathLength=1`.

## 5. Performance
- Static SVG layer ~240 KB of path data, inlined in server HTML (gzip ≈ 70 KB). Painted once.
- Per frame: one transform on the world layer, ~20 pin transforms, and the active chapter's tweens. No React re-renders during scroll (refs only).
- Mobile: k = 0.62 reduces raster area. Offscreen tweens don't run (scrubbed ScrollTriggers only update in range).
- Fonts are already self-hosted.

## 6. Accessibility
- The stage is `aria-hidden`. Everything it shows is stated in the field sheets: route lengths, fees, risk notes.
- Chapters are `<section>`s with headings, and the altimeter is a `<nav>` of anchor links.
- Programme rows and service items are focusable buttons/links; hover effects are mirrored on `:focus-visible`.
- **Reduced motion:** camera cuts, no Lenis, everything drawn.

## 7. Build integrity
- `npm run terrain` regenerates the data. The generated JSON is committed with the source, so `next build` never needs d3.
- tsc, eslint and next build must pass. `research/` and `archive/` are excluded.
