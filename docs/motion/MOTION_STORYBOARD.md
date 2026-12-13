# Berij homepage — motion storyboard

## A. Motion language

**Principles**
1. **Motion explains, it doesn't decorate.** Every move shows a relationship: a struck tip answered by a ticked principle, theory leading to practice on a timeline, a market day passing on a dial, a wallet locking at insurance.
2. **Calm and controlled.** No bounce, no elastic easing, no rotation for its own sake, no constantly moving background. The only always-on motion is the offerings ticker and the "On air" dot.
3. **Each section owns one gesture,** so no two sections move the same way (see the inventory).
4. **Reading always wins.** Text is fully legible at rest. A scrub never leaves body copy half-faded once the section has settled, and CTAs are never animated out of view.

**Duration scale** (`motion.ts → DUR`)
| Token | Seconds | Use |
|---|---|---|
| `xs` | 0.2 | colour/state changes, hover |
| `s` | 0.45 | micro-interactions, tab indicator (Flip) |
| `m` | 0.8 | element entrances |
| `l` | 1.1 | headline line rises |
| scrub | `scrub: 0.6` (smoothing seconds) | all scroll-linked timelines |

**Easing** (`EASE`)
| Token | Curve | Use |
|---|---|---|
| `out` | `expo.out` | entrances (fast start, long settle) |
| `inOut` | `power2.inOut` | shape and size changes (the live window) |
| `scrub` | `none` | anything tied to scroll position |
| `ui` | `power3.out` | hover, magnetic buttons, tabs |

**Staggers:** lines 0.08 s · words 0.03 s (scrub-mapped) · characters 0.02 s · list rows 1 unit per row in scrubbed timelines.

**Scroll behaviour:** Lenis smoothing (duration 1.15) on desktop and touch, synced to the ScrollTrigger update. Pins are used **twice only** (live session, community track); everything else is sticky CSS or free scroll. Pins never exceed +220% of the viewport. Anchors use `lenis.scrollTo` with a nav offset.

**Interaction states:** buttons get a 0.2 s colour change, an arrow nudge of 3 px and, on primary CTAs, a magnetic pull of ≤ 6 px (desktop pointer only). Tabs use a Flip-animated indicator. Nav: hides when scrolling down, returns when scrolling up, with a 2 px scroll-progress line. Focus is always visible (2 px spark outline).

**Responsive rules** (`gsap.matchMedia`)
- `≥ 900px`: full choreography.
- `< 900px`: no horizontal pin (the community track becomes a vertical list with per-card reveals). The course stack becomes non-sticky cards. The live pin runs at a shorter distance (+150%). The magnetic effect is off.
- Touch devices: no hover-dependent content; the hero tabs work on tap.

**Reduced motion** (tiered, per `accessible-animation`): Lenis is off; no pins, scrubs, parallax or text splitting; content renders in its final state. The ticker stops. Kept: 0.2 s opacity cross-fades for the tab output, and state colours for the active service row and journey rail.

## B. Storyboard

| # | Section | Business objective | Core message | Visual concept | Reference | Assets | Animation | Trigger | Transition out | Desktop | Mobile | Tech |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Nav | Constant route to enrol/contact | "Explore courses · Book a consultation" | White capsule, wordmark, links, dark CTA, progress line | Marco nav | — | Hides on scroll-down, returns on scroll-up; progress line `scaleX`; magnetic CTA | scroll direction, page progress | — | Full links | Menu toggle, links in sheet | React state (direction only) + GSAP quickTo |
| 1 | Hero | Say what Berij is; route each visitor | "Your growth starts here. Unlock your financial potential." | Headline left, actions right; wide forest panel (Finozest gradient + grid) holding the "I want to…" guide | Marco hero, Twain tabbed input, Finozest rising panel | gradient-tall, grid-texture | **Load:** SplitText lines rise from mask (1.1 s, expo.out, 0.08 stagger) → badge/sub/CTAs follow (0.8 s). **Tabs:** Flip indicator slides to the chosen intent and the output line cross-fades. **Scroll:** panel clip widens from an inset card to full bleed; guide drifts up 18% | load; panel top 85%→10% | Ticker of the 8 offerings under the panel | As described | Lines rise; panel widening kept (cheap clip-path); guide stacks vertically | GSAP SplitText, Flip, ScrollTrigger |
| 2 | Mission | Purpose and trust: fraud-resilient India | "A financially aware, fraud-resilient India" — tips and promises versus understanding | Statement in large sans; below it a before/after pair (Marco archive-office comp vs forest column) | Twain word ink + Marco comparison | old-office (dev comp) | **Statement:** SplitText words go from 18% to 100% ink, scrubbed. **Comparison:** each "without" row is struck through as its "with Berij" row's tick draws (DrawSVG) | statement top 75%→40%; grid top 65%→bottom 60% | Lead-in to courses: "So we teach it properly." | As described | Same (cheap); columns stack | GSAP SplitText, DrawSVG, ScrollTrigger |
| 3 | Courses | Sell the three programs with real fees and durations | Offline ₹35,000 · Online ₹25,000 · 1:1 mentorship ₹1,70,000 | Sticky stacked panels: copy, **theory→practice timeline**, fee, Enrol CTA; media right | Marco sticky panels + Finozest stacked cards | team-teal (dev comp), laptop-marble, iphone-frame | Panel underneath recedes (scale 0.94, brightness 0.86). **Timeline:** the theory segment fills, then the practical segment, proportional to months (1+3, 1+3, 3+9), scrubbed while the card enters | next card top bottom→top 120px; card top 80%→35% | Last card hands over to the live section on the paper background | Sticky stack | Non-sticky cards; timeline fills on enter (0.8 s) | GSAP ScrollTrigger, CSS sticky |
| 4 | Practical exposure | Show live trading streaming is real practice | "Learn ‖ live" — watch the trading day unfold | Split headline opens a forest window: NSE session dial 09:00→15:30, broadcast bar | Finozest home-three split | gradient-band | Pinned timeline: words part (xPercent ±60), the window grows (`scale` + `clip-path`), then the dial hand, arc, clock and session head run 09:00→15:30, and the copy rises | section top→+220% (mobile +150%) | Window copy settles before unpin | As described | Shorter pin, copy stacked | GSAP timeline + SVG |
| 5 | Mentorship & community | Mentors, alumni community, certification, membership | "You don't learn markets alone" | Horizontal track of 4 tinted panels with line glyphs and a pager | DeepBook pager + GSAP horizontal CodePen | — (line glyphs drawn in code) | Pinned horizontal track (`containerAnimation`); each glyph draws (DrawSVG) as its panel reaches centre; pager fills | section top→+(track width) | Track exits left into the services section | Horizontal pin | Vertical stack; glyph draws on enter | GSAP ScrollTrigger containerAnimation, DrawSVG |
| 6 | Financial services | Advisory/PMS, mutual funds, unlisted & pre-IPO, insurance | "When you're ready to invest, the people who taught you are still here" | Sticky left column (title + wallet Lottie), editorial index right | Marco sticky layout; Ditto Lottie runtime | wallet.json | Row crossing 58% of the viewport becomes active (ink + opacity); the Lottie scrubs from open to locked across the list (`refreshPriority` set) | list top 70%→bottom 60% | Founder panel enters | Sticky split | Column stacks; Lottie plays once on enter; rows fully legible | GSAP ScrollTrigger, lottie-web |
| 7 | Founder | Credibility: a named person stands behind the advice | Sushant Dhere, Founder & Director | Mint panel: portrait slot + story; principle line | Marco testimonial panel; Finozest char fill | gradient-tall (placeholder) | Portrait slot clip-reveals upward; the principle fills character by character (scrub) | panel top 80% | CTA band rises | As described | Same, stacked | GSAP SplitText (chars) |
| 8 | Closing CTA | Convert: explore courses, enrol, book a consultation | "Your growth starts here." | Forest band (Finozest gradient band), two CTAs | Marco closing band | gradient-band | Band opens from inset (clip-path scrub); magnetic CTAs | band top 90%→30% | Footer directly below | As described | Same | GSAP |
| 9 | Footer | Legal identity, disclaimer, navigation | Berij Financial Services Pvt. Ltd. | Rounded forest footer with oversized wordmark | Finozest footer | — | Wordmark rises once from its mask | wordmark top 95% | — | — | — | GSAP |
