# Motion research — skills, libraries, inspiration

Research date: 12 Dec 2026. Repository figures come from the GitHub API at that date.

## 1. Repositories evaluated

| Repository | Stars | Last push | Open issues | Licence | Claude skill? | Verdict |
|---|---|---|---|---|---|---|
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 19,824 | 2026-07-29 | 24 | MIT | Yes: 8 skills + Claude plugin manifest | **Installed (all 8).** Official, matches our engine (GSAP 3.13 is already a dependency) |
| [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | 17,750 | 2026-12-09 | 14 | MIT | No (library) | Already installed (1.3.4); kept. Synced to the GSAP ticker |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | 120,900 | 2026-12-11 | 404 | MIT | No | Not used. No Berij section needs real 3D (see §3) |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | 34,287 | 2026-12-08 | 13 | MIT | No | Not used, for the same reason; drei (10,253★) likewise |
| [theatre-js/theatre](https://github.com/theatre-js/theatre) | 13,303 | **2024-08-14** | 141 | Apache-2.0 | No | Rejected: no meaningful commits for over two years |
| [iart-ai/web-animation-skills](https://github.com/iart-ai/web-animation-skills) | 136 | 2026-12-08 | 1 | MIT | Yes: 11 focused skills | **Installed 2:** `accessible-animation`, `60fps-animation`. Low star count but actively maintained, and plain Markdown with no scripts |
| [frankxai/awesome-motion-design-agent-skills](https://github.com/frankxai/awesome-motion-design-agent-skills) | 351 | 2026-12-10 | 9 | CC0-1.0 | Yes: 5 skills | **Installed 1:** `web-motion-auditor` (QA rubric). Skipped the Remotion, video and generative-media skills (out of scope) |
| [discover-dmc/motionstack](https://github.com/discover-dmc/motionstack) | 6 | 2026-07-12 | 0 | MIT | Yes: ~30 skills | Rejected: very low adoption and a sprawling scope (A-Frame, Babylon, Blender, Barba, Locomotive) that conflicts with our stack |
| [motiondivision/motion](https://github.com/motiondivision/motion) | 36,292 | 2026-12-11 | 9 | MIT | No | Not added. GSAP already covers component micro-interactions; a second engine means two RAF loops and about 35 kB more JS |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | 32,870 | 2025-09-01 | 863 | MIT | No | Already installed (5.12.2) for the Finozest wallet Lottie. Maintenance is slowing, but it is stable and isolated to one lazy-loaded component |
| [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) | 1,061 | 2026-12-11 | 61 | MIT | No | Not used: we have no Rive assets, and the WASM runtime is about 150 kB |

**Vetting:** every installed SKILL.md and reference file was read before installing. None contains shell commands, network fetches or credentials.
**Installed to:** `berij/.claude/skills/` (project-scoped; nothing installed globally):
`gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-performance`, `gsap-frameworks`, `accessible-animation`, `60fps-animation`, `web-motion-auditor`.
**Conflicts:** the GSAP skills and `60fps-animation` agree (transform and opacity only, no layout-property tweens). `accessible-animation` prescribes *tiered* reduced motion, which we follow. The GSAP skills prefer `useGSAP()` from `@gsap/react`, so that 19 kB official package was added and every section was migrated to it.

## 2. Rules adopted from the skills
- `useGSAP({ scope })` everywhere, with event handlers wrapped in `contextSafe` (gsap-react).
- Create ScrollTriggers top to bottom; set `refreshPriority` on anything created late (the Lottie). Call `ScrollTrigger.refresh()` after fonts and images load (gsap-scrolltrigger).
- Animate only `transform`, `opacity`, `clip-path` and `filter`; never `width`/`height` in scroll loops. The live window was rewritten from width/height to `scale` + `clip-path` (gsap-performance, 60fps-animation).
- `gsap.matchMedia()` for desktop/mobile/reduced-motion branches (gsap-core).
- Reduced motion is tiered, not a kill switch: pins, scrubs and parallax are removed, but short opacity changes and state colours remain (accessible-animation).
- `containerAnimation` for horizontal scroll, with `ease: "none"` and no pin on child triggers (gsap-scrolltrigger).

## 3. Inspiration studied

| Source | What it does | What Berij takes |
|---|---|---|
| [Finozest home-three](https://finozest.webflow.io/home-three) (inspected live, rounds 1–3) | Headline splits and a media window grows in the gap; character fill | Live-session section; founder principle |
| [Marco](https://www.marcofi.com/en/) (inspected live) | Sticky stacked product panels; capsule nav; before/after | Courses stack; nav; mission comparison |
| [Twain](https://www.twain.ai/) (inspected live) | Tabbed hero input; manifesto paragraphs inking word by word | Hero guide; mission statement word scrub |
| [DeepBook](https://deepbook-v2-wip.webflow.io/) (inspected in browser only; robots opt-out) | Pinned panel whose content steps through states with a pager | Horizontal community track with a progress pager |
| [GSAP CodePen: horizontal scroller with per-slide timelines](https://codepen.io/GreenSock/pen/JjYPgdp) | `containerAnimation` triggers inside a pinned horizontal track | Mentorship & community track |
| [Webflow: Muted Text Reveal on Scroll](https://webflow.com/made-in-webflow/website/muted-text-reveal-on-scroll) | SplitText words go from muted to ink on scroll | Mission statement |
| [Awwwards GSAP tag](https://www.awwwards.com/inspiration_search/gsap/) | Recent Sites of the Day | Surveyed only. Finance entries found (Moto Finance, Tenity, Synthesis Capital) were **not** inspected in depth, so no behaviour is copied from them |

**Why no WebGL:** every Berij message (courses, live sessions, services, founder) reads better as type, real device mockups and a few precise vector motions. A 3D "financial ecosystem" would be decoration that the brief rules out ("do not add 3D simply to demonstrate technical ability"). If Berij later supplies real footage of live sessions, a video-texture transition would be the first place WebGL earns its cost.
