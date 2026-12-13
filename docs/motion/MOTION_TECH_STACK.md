# Motion tech stack

| Layer | Choice | Version | Why | Cost |
|---|---|---|---|---|
| Framework | Next.js App Router + React | 16.4 / 19.3 | Existing, unchanged | — |
| Animation engine | GSAP + ScrollTrigger | 3.13.0 | Already installed; all plugins free | Existing |
| GSAP plugins | SplitText, DrawSVGPlugin, Flip | bundled with gsap 3.13 | Line/word text reveals, line-icon drawing, tab indicator | 0 new packages |
| React binding | @gsap/react (`useGSAP`) | 2.1.2 | Official; automatic cleanup and `contextSafe` | +19 kB unpacked |
| Smooth scroll | Lenis | 1.3.4 | Already installed; driven by `gsap.ticker` (one RAF loop); off under reduced motion | Existing |
| Vector animation | lottie-web (svg renderer, lazy `import()`) | 5.12.2 | Finozest wallet Lottie, scroll-scrubbed | Existing, code-split |
| 3D / WebGL | none | — | No section needs it (MOTION_RESEARCH §3) | — |
| Motion (Framer) | none | — | GSAP covers micro-interactions; avoids a second engine | — |

## Architecture
- `src/components/home/motion.ts` holds the motion tokens (durations, eases, staggers), `registerMotion()` and the media queries.
- Each section owns exactly one `useGSAP` scope. Nothing animates outside its own section.
- `smooth-scroll.tsx` runs one Lenis instance on `gsap.ticker`, calls `ScrollTrigger.refresh()` after `document.fonts.ready` and `window.load`, and handles anchor links (keyboard and touch scrolling stay native).
- No React state in scroll paths. The only `setState`s are the hero tab and the nav/rail visibility, and those are throttled to changes.
