# Visual QA report — Berij homepage (round 5, motion)

Tested in the Claude desktop browser pane against `next dev` on http://localhost:3100.
Each viewport: fresh load → scripted scroll to bottom in half-viewport steps → reverse scroll to top → checks.

| Viewport | Page width (max during scroll) | Console / runtime errors | Broken images | Section overlap | Pins | Result |
|---|---|---|---|---|---|---|
| 1920×1080 | 1905 (= viewport − scrollbar) | 0 | 0 | none | 2 (live, community) | Pass |
| 1440×900 | 1425 | 0 | 0 | none | 2 | Pass |
| 1366×768 | 1351 | 0 | 0 | none | 2 | Pass |
| 768×1024 | 753 | 0 | 0 | none | 1 (live; community stacks) | Pass |
| 390×844 | 390 | 0 | 0 | — | 1 | Pass |
| 375×812 | 375 | 0 | 0 | — | 1 | Pass |

## Interaction checks
- **Hero tab indicator (Flip):** clicking "invest my savings" moves the indicator; measured mid-flight at x=361 and on the target at x=677; `aria-selected` and the output line update.
- **Reverse scroll:** hero clip-path, mission ink and live window all return to their start states (hero panel re-read as `inset(0% 1.74%)` at scrollY≈0 after settling).
- **Anchors with Lenis:** mobile menu link `#invest` lands 89px from the top (88px offset clears the nav).
- **Reload mid-page:** triggers refresh on `document.fonts.ready` and `load`; no jump observed.

## Issues found and fixed during QA
1. Live window overran the "Learn / live" words before they faded → retimed (ease-in window, words travel 90%, fade at 0.6).
2. Founder principle split "follows" across two lines (chars-only SplitText) → `words,chars`.
3. Community cards sat under the journey rail at 1440 → track bottom padding 88px.

## Reduced motion
Not emulated: the pane can emulate colour scheme but not `prefers-reduced-motion`. Covered by code instead:
- every animated section gates its tweens behind `MQ.motion`, `MQ.desktop` or `MQ.mobile` (all include `prefers-reduced-motion: no-preference`);
- live adds `is-static` (window open, dial at close) under `MQ.reduce`; Lenis is not started; Lottie jumps to its last frame;
- CSS `@media (prefers-reduced-motion: reduce)` stacks the community track vertically.
**Recommended manual check:** turn on Windows "Animation effects: Off" and reload.

## Build
`tsc --noEmit` clean · `eslint src` clean · `next build` succeeds (/, /_not-found, /icon.svg prerendered static).

## Not covered
- Real-device touch scrolling (iOS Safari / Android Chrome); tested via viewport emulation only.
- Frame-rate profiling; animations use transform, opacity and clip-path only, but no Performance trace was recorded.
