# Animation inventory

Each section has a distinct signature move. The table also records what is deliberately **not** repeated.

| ID | Section | Element | Type | Trigger / range | Duration / ease | Plugin | Reduced motion | Mobile |
|---|---|---|---|---|---|---|---|---|
| N1 | Nav | Capsule hide/show | state transition | scroll direction, y > 300 | 0.5 s CSS `--ease` | — | instant | same |
| N2 | Nav | Progress line | scroll-linked `scaleX` | page 0→100% | linear | ScrollTrigger | kept (no movement besides the bar) | same |
| N3 | Global | Magnetic primary CTAs | pointer-follow ≤ 6 px | pointermove | quickTo 0.45 s power3.out | gsap.quickTo | off | off |
| H1 | Hero | Headline lines | mask rise | load | 1.1 s expo.out, 0.08 stagger | SplitText | static | same |
| H2 | Hero | Badge, sub, CTAs | rise + fade | load +0.35 s | 0.8 s expo.out | — | static | same |
| H3 | Hero | Tab indicator | Flip between tabs | click / hover / keyboard | 0.45 s power3.out | Flip | instant | same |
| H4 | Hero | Intent output | cross-fade | tab change | 0.2 s | CSS | kept | same |
| H5 | Hero | Panel | clip-path inset→full | panel top 85%→10% | scrub 0.6 | ScrollTrigger | full bleed | same |
| H6 | Hero | Offerings ticker | continuous marquee | always | 42 s linear | CSS | stopped | same |
| M1 | Mission | Statement words | ink scrub 18→100% | top 75%→40% | scrub | SplitText | full ink | same |
| M2 | Mission | Without rows | strike-through draw | grid top 65%→bottom 60% | scrub, paired | ScrollTrigger | struck | same |
| M3 | Mission | With ticks | stroke draw | paired with M2 | scrub | DrawSVG | drawn | same |
| C1 | Courses | Card underneath | scale 0.94 + brightness 0.86 | next card entering | scrub | ScrollTrigger | none (non-sticky) | none |
| C2 | Courses | Theory→practice timeline | segment fills, months count | card top 80%→35% | scrub | ScrollTrigger | full | plays on enter 0.8 s |
| L1 | Live | "Learn ‖ live" words | split apart | pinned 0→1 | scrub, none | ScrollTrigger pin | hidden, window shown | same, shorter |
| L2 | Live | Window | `scale` + clip-path radius | pinned 0→1 | power2.inOut | — | final state | same |
| L3 | Live | Session dial (arc, hand, clock, head) | time scrub 09:00→15:30 | pinned 1→2.4 | none | — | final state | same |
| L4 | Live | "On air" dot | blink | always while visible | 1.2 s | CSS | static | same |
| K1 | Community | Horizontal track | translateX | pinned, +track width | none | containerAnimation | vertical list | vertical list |
| K2 | Community | Line glyphs | stroke draw | panel centre | 0.9 s expo.out | DrawSVG | drawn | on enter |
| K3 | Community | Pager | fill per panel | track progress | scrub | — | hidden | hidden |
| S1 | Services | Active row | ink/opacity state | row crosses 58% | 0.5 s CSS | ScrollTrigger toggleClass | all rows ink | all rows ink |
| S2 | Services | Wallet Lottie | frame scrub | list top 70%→bottom 60% | scrub 0.6 | lottie-web | last frame | plays once |
| F1 | Founder | Portrait slot | clip reveal upward | panel top 80% | 1.1 s expo.out | — | shown | same |
| F2 | Founder | Principle | per-character fill | top 80%→bottom 45% | scrub | SplitText chars | full | same |
| X1 | Closing | CTA band | clip inset→full | top 90%→30% | scrub | ScrollTrigger | full | same |
| X2 | Footer | Wordmark | mask rise | top 95% | 1.2 s expo.out | — | static | same |

**Not used anywhere:** generic fade-up-on-every-section, parallax floating cards, rotations, bounce/elastic eases, particle backgrounds, cursor followers.
