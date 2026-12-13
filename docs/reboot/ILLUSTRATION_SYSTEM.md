# Illustration system — cartographic technical drawing

All artwork is generated from one world model (`src/components/ascent/world.json`), so geometry, labels and animation share coordinates. **World:** 3200 × 2000 units.

## 1. Terrain (generated)
`scripts/build-terrain.mjs` → `terrain.generated.json` (build time, d3-contour ISC).

- **Height model**, the sum of:
  - anisotropic Gaussian landforms (summit sharpened with exponent 0.6);
  - a mesa with a *directional* steep face (south-west, the cliff the shortcut hits);
  - 4-octave value noise and domain warping (warp 140), so contours bend like surveyed ground.
- **Contours:** every 0.045 of height, 23 levels; every 5th is an **index contour**. The grid extends 160 units beyond the map so rings close off-canvas (no straight edges).
- **Hachures:** short strokes downhill where slope exceeds a threshold, so they only appear on dangerous ground.
- **Routes:** Catmull-Rom → cubic Bézier through authored waypoints. The same sampling yields the **elevation profiles** used in the courses chart, so map and chart can never disagree.

## 2. Stroke and colour
| Element | Stroke | Colour | Opacity |
|---|---|---|---|
| Contour | 0.9 | forest #0f3a28 | .20 |
| Index contour | 1.6 | forest | .45 |
| Hachure | 1.1 | ink #101813 | .55 |
| Survey grid | 0.75, 2/6 dash | forest | .14 |
| Trail ahead (unwalked) | 2.5, 1/9 dash, round caps | ink | .55 |
| Trail walked | 3.5 | marigold #f1b23a | 1 |
| Shortcut | 2.5, 10/10 dash | ink | .8, ends in × |
| Region boundary | 1.5, 6/6 dash | forest | .6 |
| "Survey incomplete" | hatch pattern 45°, 8 spacing | forest | .25 |
| Paper | — | #f4f2ec | grain via one SVG feTurbulence tile (static) |

## 3. Symbol library (`symbols.tsx`)
All symbols are 24-unit glyphs, 1.5 stroke, round joins. They're drawn in world space, or in HTML pins when they must stay crisp at any zoom.

| Symbol | Meaning |
|---|---|
| Triangle spot height | named peak |
| Two-pole tent | camp (theory camp, alumni camp ×3) |
| Circle with 8 ticks | observation point (lookout) |
| Flag on pole | summit register (certification) |
| House outline | members' hut (membership, continued access) |
| Signpost | junction / shortcut sign |
| × | dead end / sheer drop |
| Filled marigold dot in a spark ring | **You are here** |
| Rope: two dots joined by a catenary | mentor + learner |

## 4. Lettering
- **Place names:** Fragment Mono 11px uppercase, letter-spacing .08em, ink, on a paper halo (paint-order stroke) so they read over contours.
- **Region names (services):** Open Sauce One 15px, weight 600, sentence case.
- **Grid references:** columns A–H every 400 units, rows 1–5.

## 5. Composition by scene (world rects)
| Scene | Focus rect (x, y, w, h) | Field sheet side |
|---|---|---|
| 0 Trailhead | whole map | left |
| 1 The fork | 520, 1000, 640, 720 | right |
| 2 Two routes | 380, 480, 1800, 1260 | left (wide sheet) |
| 3 Observation point | 1380, 1040, 300, 230 | right |
| 4 Rope team | 1460, 440, 860, 700 | left |
| 5 The ranges | 2220, 120, 960, 1220 | left |
| 6 Cartouche | 2560, 1520, 600, 420 | left |
| 7 The whole route | whole map | none |

## 6. What we deliberately don't draw
No people, no coins, no charts going up and to the right, no bull or bear, no rupee symbols as decoration, and no 3D objects. The only chart is the elevation profile, and it plots months against altitude, labelled as depth of practice.
