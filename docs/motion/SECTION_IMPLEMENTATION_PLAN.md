# Section implementation plan and tracker

Order of work: foundation → hero → mission → courses → live → community → services → founder → closing → footer → full QA.
Each section is implemented, tested in the running app (forward and reverse scroll, 1440 and 375), refined, then marked complete.

## Foundation
- `motion.ts`: tokens, plugin registration (ScrollTrigger, SplitText, DrawSVGPlugin, Flip, useGSAP), `MQ` media queries.
- `smooth-scroll.tsx`: refresh after fonts and load; skip Lenis under reduced motion.
- Content: real course fees and durations, Berij Financial Services Pvt. Ltd. positioning and mission, Founder & Director title.

## Content gaps (not invented; shown as "details on enquiry" or omitted)
| Gap | Where it would go |
|---|---|
| Founder biography and experience ("existing approved" bio was not supplied in any file) | Founder section body |
| Founder portrait | Founder portrait slot |
| Mentor names and profiles | Community → Mentors |
| Alumni community format (group, meet-ups, platform) | Community → Alumni |
| Certification details (issuer, criteria) | Community → Certification |
| Membership tiers / lifetime access terms ("where applicable") | Community → Membership |
| Contact channels (phone, email, address, WhatsApp) | Closing, footer |
| Regulatory registrations (if any) | Footer; nothing is claimed until supplied |

## Tracker

| Section | Storyboard | Implemented | Browser tested | Status |
|---|---|---|---|---|
| Nav | Yes | Yes | Yes (1440, 375) | Done — scroll progress bar, magnetic CTA, hide-on-scroll |
| Hero | Yes | Yes | Yes (1920–375) | Done — SplitText line mask, Flip tab indicator verified mid-flight → target |
| Mission | Yes | Yes | Yes (1440) | Done — word ink scrub, strike + DrawSVG ticks |
| Courses | Yes | Yes | Yes (1440, 390) | Done — 12-month theory/practical timeline, fees, Enrol CTA |
| Practical learning (live) | Yes | Yes | Yes (1440, 390) | Done — clip-path + scale window (was width/height); retimed so the window stays in the gap |
| Mentorship & community | Yes | Yes | Yes (1920–375) | Done — new section; pinned horizontal track ≥900px, vertical stack below |
| Financial services | Yes | Yes | Yes (1440, 375) | Done — useGSAP; Lottie scrub desktop / play-once mobile; anchor lands under nav |
| Founder | Yes | Yes | Yes (1440) | Done — portrait clip reveal, word-safe char fill (fixed mid-word break) |
| Closing CTA | Yes | Yes | Yes (1440) | Done — band opens from inset, magnetic Explore courses + Book a consultation |
| Footer | Yes | Yes | Yes (1440) | Done — legal name, wordmark rise |

## Implementation log
(appended per section)

- **Foundation:** `motion.ts` tokens (DUR/EASE/STAGGER/MQ) and plugin registration; every section moved from `useEffect + gsap.context` to `useGSAP` + `gsap.matchMedia`.
- **Hero / Mission / Courses:** built and tested at 1440. Flip indicator measured mid-flight (x=361) and on target (x=677).
- **Live:** width/height tween replaced with clip-path + scale (compositor-only). First pass let the window overrun the split words; fixed by ease-in on the window, wider word travel and an earlier fade.
- **Community:** new `community.tsx`; containerAnimation drives the DrawSVG glyphs and pager pips. Track padding raised so the journey rail clears the cards.
- **Invest:** `useGSAP`; `WalletLottie` re-sorts and refreshes ScrollTrigger after its async load; play-once on mobile.
- **Founder / Closing / Footer:** SplitText `words,chars` (chars-only broke "follows" across lines); legal name in footer; page title updated.
- **QA:** see `VISUAL_QA_REPORT.md`.
