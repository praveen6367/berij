# Creative concepts — "The journey to financial confidence"

Three genuinely different directions, each scored on creative quality, business fit and feasibility. None of them reuses the old section layout.

---

## Concept A — "Market Town" (isometric illustrated world)

1. **Central metaphor.** Berij is a small town you walk through. The school (offline courses), a lit window with a laptop (online), the trading floor tower (live streaming), the mentor's house, and a financial quarter of four buildings (advisory, mutual funds, insurance, pre-IPO vault).
2. **Storytelling approach.** One isometric world. The camera glides street by street, buildings assemble as you arrive, and a small figure walks the route.
3. **Illustration style.** Clay-toned isometric blocks, generated from a projection module (isostate / qdrodl technique).
4. **Animation techniques.** Projection primitives, building assembly (face-by-face reveal), viewBox camera, a walking figure on a path.
5. **Business narrative.** Every service is a building, so all of them are always discoverable.
6. **Why it suits Berij.** It's friendly and legible, and it shows "everything under one roof" literally.
7. **Complexity.** High. Dozens of distinct buildings must each look crafted, or the town reads as a toy kit.
- **Risk.** Isometric clay towns are a recognisable SaaS-explainer trope in 2025–26, and "a town" doesn't say anything about *confidence* or *risk*.

## Concept B — "The Field Notebook" (editorial line drawing)

1. **Central metaphor.** A learner's notebook. As you scroll, its pages fill with ink: first rough questions, then annotated diagrams, then a confident practice log.
2. **Storytelling approach.** A single sheet of paper in the centre. Ink draws itself, pages turn, and margins carry Berij's answers.
3. **Illustration style.** One-colour technical pen drawing with marigold annotation marks, like an engineer's or naturalist's notebook.
4. **Animation techniques.** DrawSVG ink strokes, a page-turn (3D CSS transform), handwriting-like stroke order, annotation callouts.
5. **Business narrative.** Theory pages, practical pages, the mentor's notes in the margin, and a final page listing services.
6. **Why it suits Berij.** It's education-first and honest, and reads as calm and studious.
7. **Complexity.** Medium.
- **Risk.** It stays flat and literal ("a book"), the services feel tacked on, and handwriting-style lettering drifts toward the cursive type the brief forbids.

## Concept C — "The Ascent" (a survey map of financial confidence) ✅ selected

1. **Central metaphor.** Financial confidence is *altitude*. The site is a topographic survey map of a mountain that Berij guides people up. A map is a promise of *understanding the terrain* before you move, which is exactly Berij's argument against tips and "guaranteed returns".
2. **Storytelling approach.** One continuous map stays on screen for the whole visit, and the story's chapters scroll over it. A "You are here" marker leaves the trailhead in the hero and travels the trail as you read. At the end, the camera pulls back to show the whole route you've just covered, and the marker is back at the trailhead: *your growth starts here.* Scenes transform rather than disappear, because the camera moves within one world.
3. **Illustration style.** Cartographic technical drawing:
   - contour lines (every fifth one heavier, an "index contour");
   - hachures where the ground is dangerous;
   - spot heights, dashed trails, camp symbols, a lookout, signposts;
   - a cartouche (the map's title block), a legend and a scale bar.
   - All of it is generated from one terrain model, so it is precise, coherent and impossible to mistake for a template.
4. **Animation techniques.**
   - Contour lines survey themselves in (staggered by elevation).
   - A CSS-transform camera flies between chapter waypoints.
   - A marker moves along a MotionPath.
   - DrawSVG trails; an elevation profile draws as a chart.
   - A circular lookout lens opens onto the live market session.
   - Two linked markers (guide and learner) move as a rope team.
   - Terrain regions highlight for the services.
5. **Business narrative (scene by scene).**
   - **Trailhead:** your growth starts here.
   - **The fork:** a dashed "Guaranteed returns · Hot tip" shortcut runs straight into a cliff. The marked trail is slower and explained, which is the fraud-resilience mission.
   - **Two routes:** the 4-month base route (offline ₹35,000 / online ₹25,000) and the 12-month guided route (one-to-one mentorship, ₹1,70,000). They're drawn on the map and as an elevation profile whose x-axis is *months* (theory, then practical).
   - **Observation point:** live trading streaming. Watch the market from the lookout before you move.
   - **Rope team:** one-to-one mentorship, the alumni camp, the summit register (certification), the hut (membership and continued access).
   - **The ranges beyond:** four regions for advisory & PMS, mutual funds, insurance (the shelter) and unlisted / pre-IPO (honestly marked as *less-mapped, higher-risk terrain*).
   - **Cartouche:** "Surveyed by Sushant Dhere, Founder & Director".
   - **Legend / colophon:** footer, disclaimer, contacts.
6. **Why it suits Berij.**
   - The metaphor carries the *real* message: understand before you act, respect risk, and progress over months, not overnight.
   - It makes course duration physical: route length is months and the scale bar is time.
   - It lets us state on the page that *altitude means depth of practice, not returns*, so nothing implies performance.
   - Nobody in Indian retail-finance education looks like this.
7. **Complexity.** Medium-high, but the hard part is a *procedural* terrain built once by a script. Every later scene reuses the same world, symbols and camera.

---

## Selection

| Criterion | A Market Town | B Notebook | C Ascent |
|---|---|---|---|
| Creative distinctiveness | Medium (known trope) | Medium | **High** |
| Says something true about Berij (risk, patience, guidance) | Low | Medium | **High** |
| Every service discoverable | **High** | Medium | High |
| Continuous narrative (scenes transform) | High | Medium | **High** |
| Illustration quality achievable in code | Medium | High | **High** (procedural cartography) |
| Mobile adaptation | Medium | High | High (map reframes) |
| Performance | Medium | High | High (static SVG layer, compositor camera) |

**Selected: C — "The Ascent".** It isn't the easiest of the three (B is), but it is the only concept whose metaphor *argues* Berij's case: understanding the terrain before moving is the opposite of a tip. From B it borrows the editorial, single-ink restraint and the annotation voice.
