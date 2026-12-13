# Berij homepage — reference audit, inventory & blueprint (round 2)

> **Round 3 note:** the section selection and blueprint below (§4–§5, §7) are superseded by `CREATIVE_DIRECTION.md`. This file remains the record for the animation inventory, Ditto assets and licensing.

Date: 2026-12-11. All six references were re-inspected **live** in a browser (scrolled end-to-end, DOM/runtime probed), not just from Ditto output.

## 1. Live reference audit

| Site | Stack (probed) | Height | What's genuinely excellent |
|---|---|---|---|
| **Osborne Systems** | Webflow + Lenis, 3 Lotties, 3 canvases, 6 product videos, 198-frame image sequences, 5 sticky containers | 20,750px | Horizon loader; scroll-driven giant sentence; black↔light section crossfades; **pinned split "Inputs → Core engine → Outputs"** with tab progress bar and animated P&ID schematic; team grid with accent card; **vertical rolling "partners" wheel** with active highlight + detail pane |
| **DeepBook** | Webflow + GSAP + ScrollTrigger, 3 Lotties, 1 canvas | 8,990px | Line-field canvas hero; **pinned stack panel** (accent panel cycling statements + isometric illustration morphing + pager); crosshair-cornered dot grid |
| **Twain** | — (clone timed out) | — | **Sticky serif title + manifesto paragraphs inking word-by-word**, final line highlighted; fanned cards; **arc orbit of icons** rotating on scroll |
| **Marco** | Framer, 3 sticky containers, no canvas/video | 8,705px | Editorial photography with glass UI overlays; **"Without / With" comparison**; stacked sticky product panels |
| **Finozest (home-three)** | Webflow IX | — | Character-fill headings; **giant headline whose words split apart to reveal media in the gap**; pinned split with scroll-rotated device |
| **Finozest (home-one)** | Webflow IX | — | Gradient-blob hero, phone + wallet cards (weakest reference for Berij's tone) |

## 2. Animation inventory

| # | Source | Section | Trigger | Behaviour | Timing / easing (observed) | Reusable directly? | Berij status |
|---|---|---|---|---|---|---|---|
| A1 | Osborne | Loader | time | Hairline draws outward, words part to edges, curtain lifts | ~2.5s, `cubic-bezier(.36,.33,0,1)` (from clone) | No (Webflow IX) — rebuilt | Rebuilt (§0) |
| A2 | Osborne | Giant sentence | scroll-linked | Single line of huge type translates horizontally while pinned | scrub | No — rebuilt | Rebuilt (§3) |
| A3 | Osborne | Section colour | scroll-linked | Background crossfades black ↔ light between chapters | scrub | Rebuilt | Rebuilt (all) |
| A4 | Osborne | How it works | scroll-linked, pinned | Left visual panel swaps schematic per step; right title swaps; top tab bar fills | scrub, steps | Lottie/schematic proprietary — rebuilt as original SVG | Rebuilt (§4) |
| A5 | Osborne | P&ID schematic | time + scroll | Line-art pipes with flow pulses, node highlight | loop ~2s | Proprietary — original SVG drawn | Rebuilt (§4) |
| A6 | Osborne | Partners wheel | scroll-linked, pinned | Vertical list rolls; centred item turns accent; detail pane swaps | scrub | Rebuilt | Rebuilt (§7) |
| A7 | Osborne | Team | scroll reveal | Portrait grid + accent card | ease-out | Photos proprietary | Layout rebuilt (§8) |
| A8 | DeepBook | Hero | time + pointer | Canvas line field with travelling arcs | loop | Rebuilt originally in round 1 | Replaced by guilloché engraving (§1) |
| A9 | DeepBook | Stack panel | scroll-linked, pinned | Statement cycles, iso illustration morphs, pager advances | steps | Lotties proprietary — original iso SVG | Rebuilt (§6) |
| A10 | Twain | Manifesto | scroll-linked | Sticky serif title; paragraphs ink word by word; last line highlighted | scrub | Rebuilt | Rebuilt (§2) |
| A11 | Twain | Orbit | scroll-linked | Icon arc rotates around heading | scrub | Icons are 3rd-party logos | Pattern used in §5 dial |
| A12 | Finozest-3 | Split headline | scroll-linked | Words part horizontally, media window grows in the gap | scrub | Rebuilt | Rebuilt (§5) |
| A13 | Finozest-3 | Char fill | scroll-linked | Heading characters fill grey → ink | scrub | Rebuilt | Used in §9 |
| A14 | Marco | Comparison | scroll reveal | Without/With columns, crossed vs checked rows | stagger | Rebuilt | Rebuilt (§9) |

## 3. Ditto asset inventory & licensing

| Clone | Assets | Components/sections generated | Reusable? |
|---|---|---|---|
| osborne | 198 webp (image sequences/photos), 24 jpg, 21 png, 6 mp4, 5 webm, 3 Lottie JSON, fonts: **Overused Grotesk** (variable 300–900), Elios, LCDDot TR | hero, feature-grid, gallery-showcase, logo-cloud | **Overused Grotesk: yes (SIL OFL)** — shipped. Everything else proprietary → not shipped. |
| marcofi | 3 jpg, 14 png, portraits (AVIF), fonts: Inter, **Fragment Mono**, Open Sauce One/Sans, Satoshi | 10 sections, 15 components | **Fragment Mono: yes (SIL OFL)** — shipped. Photos/portraits proprietary. |
| finozest-home-one / -three | ~110 webp, 60 svg, Lottie JSON, fonts: Inter, Lato, Sequel Sans | 7–9 sections each | Paid Webflow template — **no assets shipped** without a purchased licence. |
| twain, deepbook | — | — | Twain: Ditto capture timeout. DeepBook: robots.txt opts out of automated access — respected; nothing captured. |

Ditto's runtime (`DittoMotion`) only replays basic reveals/marquees, so no generated motion code was worth porting; the generated section markup is tied to proprietary layouts and copy. Patterns were reconstructed instead.

## 4. Best-in-class selection per requirement

| Requirement | Winner | Why |
|---|---|---|
| Loader | Osborne | Most distinctive, brand-led opening |
| Hero | DeepBook's living canvas idea → re-art-directed as a **guilloché engraving** | Canvas craft of DeepBook, but guilloché (banknote/security engraving) reads as wealth and trust, not crypto |
| Typography | Osborne (Overused Grotesk) + Twain (editorial serif) | Confident grotesk + humane serif = expertise + mentorship |
| Scroll storytelling | Twain manifesto + Osborne giant sentence | Strongest narrative pacing |
| Ecosystem diagram | Osborne P&ID schematic | Most sophisticated graphic; maps 1:1 to "how Berij's services connect" |
| Live markets | Finozest split headline | Turns "live trading streaming" into a reveal moment |
| Education programs | DeepBook pinned stack | Three programs = three states; iso art differentiates |
| Services | Osborne rolling wheel | Seven services without a card grid |
| Founder | Osborne team layout | Portrait + accent card, editorial |
| Trust | Marco comparison | Honest contrast without invented stats |
| CTA + footer | Osborne "Meet us" + oversized wordmark | Calm, premium close |

## 5. Blueprint

Art direction: warm paper (#efece4) and deep ink (#0d1310) with Berij green as a refined emerald (#1d6b3a) and the bright spark (#2fbf3e) used sparingly. Chapters alternate paper ↔ ink via scroll crossfades.

0. Loader (A1) — "Berij ✦ Wealth, understood"
1. Hero — identity: guilloché canvas, headline, CTAs, service ticker
2. Manifesto (A10) — expertise
3. Giant sentence (A2) — transition into ink
4. Ecosystem schematic, pinned (A4+A5) — the financial ecosystem
5. Live markets split headline (A12) — practical market experience (NSE session timings)
6. Programs stack, pinned (A9) — offline / online / one-to-one (fees & durations: **to be supplied**)
7. Services wheel, pinned (A6) — seven services
8. Founder (A7) — Sushant Dhere (photo & bio: **to be supplied**)
9. Trust comparison (A14 + A13) — the Berij way
10. CTA + footer — consultation, risk disclosure

## 6. Open items needing Berij input
- Course **prices and durations** (not found in any provided file, Drive, or web) — placeholders read "Fees on enquiry / Duration to be confirmed".
- Founder photo and verified bio.
- Contact channels (phone / WhatsApp / email / address) and any regulatory registration numbers.

## 7. Implementation status (round 2 build)

| § | Section | File | Pattern | Verified in browser |
|---|---|---|---|---|
| 0 | Loader | `shell.tsx` | Osborne horizon loader | ✓ |
| 1 | Hero | `hero.tsx`, `guilloche.tsx` | Live guilloché engraving canvas (pointer-reactive) | ✓ desktop + mobile |
| 2 | Manifesto | `story.tsx` | Twain sticky serif + word ink + highlighter | ✓ |
| 3 | Giant sentence | `story.tsx` | Osborne pinned horizontal type, paper→ink | ✓ |
| 4 | Ecosystem | `ecosystem.tsx` | Osborne pinned split + original P&ID schematic, 3 stages | ✓ node states switch per stage |
| 5 | Live markets | `live.tsx` | Finozest split headline → broadcast window with NSE session dial (no price chart) | ✓ |
| 6 | Programs | `programs.tsx` | DeepBook pinned stack + original isometric SVGs | ✓ |
| 7 | Services | `chapters.tsx` | Osborne rolling wheel + original line glyphs | ✓ |
| 8 | Founder | `chapters.tsx` | Osborne team layout, placeholder portrait | ✓ |
| 9 | Trust | `chapters.tsx` | Marco without/with + Finozest char-fill | ✓ |
| 10 | CTA + footer | `chapters.tsx` | Osborne close + outlined wordmark + SEBI-style risk line | ✓ |

All copy lives in `src/content/berij.ts`. Removed from round 1: phone mockup, floating balance cards, "Money moves the world" depth cloud, plan cards, generic bento.
Checks: `tsc`, `eslint`, `next build` pass; no horizontal overflow at 375px; reduced-motion disables pins/scrubs.
