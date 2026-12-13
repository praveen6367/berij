# Visual acceptance — "The Ascent" (round 6 reboot)

Tested on http://localhost:3100 in the built-in browser at 1440×900, 1920×1080, 768×1024, 390×844 and 375×812.
`tsc`, `eslint src` and `next build` are clean. The page is static-prerendered.

## Scene tracker

| # | Scene | Business message | Verified in browser | Notes / refinements made |
|---|---|---|---|---|
| 0 | Trailhead | Your Growth Starts Here / Unlock Your Financial Potential, four intents | ✅ load draw-in, marker, route labels | The frame was moved so "You are here" sits clear of the sheet. Camp, observation point and summit are labelled from the first frame |
| 1 | The fork | Mission (verbatim) + shortcut vs marked trail | ✅ shortcut draws on, signs and cross pop, labels | Signs were separated. Labels now fade instead of their positioned containers |
| 2 | Two routes | Three courses, fees, months, Enrol | ✅ profile draws, route highlight, fees legible | — |
| 3 | Observation point | Live trading streaming, NSE session timings | ✅ lens opens, hand sweeps 09:00→15:30, closes | The lens footer was simplified to its end times and source |
| 4 | Rope team | Mentors, alumni, certification, membership | ✅ team climbs, alumni tents, flag, hut | Fixed: GSAP was overwriting the SVG symbol transforms, so symbols now animate an inner `.sym__in` group |
| 5 | The ranges | Advisory & PMS, mutual funds, insurance, unlisted / pre-IPO + risk note | ✅ regions ink in, the active service follows the reading line | The active service is now chosen by position (works for fast jumps and reverse scroll) |
| 6 | Cartouche | Founder — Sushant Dhere, Founder & Director | ✅ frames draw, principle fills | Bio and portrait are shown as clearly marked gaps |
| 7 | The whole route | Closing CTAs | ✅ full-map pull-back, restart marker | — |
| — | Legend footer | Legend, altitude statement, disclaimer, nav | ✅ | The altimeter now sits beneath the footer |

The checks ran a full scroll down then back up at 1440, 390 and 375 wide. They found:

- all 8 scenes reached, and the page returns to scene 0 at the top;
- no horizontal overflow (scrollWidth equals the viewport width);
- no runtime errors.

The console still shows errors that mention `src/components/home/live.tsx` and an intermediate `symbols.tsx` parse error. They are from earlier page loads, flagged "(from an earlier page load)", and are not current.

## Mobile (<900 px)

- The map uses the top 48% of the screen and the sheets run full width below it.
- Each scene has its own mobile framing (`mrect` in `world.json`).
- Scrubbed scene animations finish within the first half-screen of each chapter, while the map is still visible. The lens plays over its first ~90% of a screen.
- The pre-IPO risk pin is hidden on phones because the sheet carries the same note.

## Reduced motion

This was checked in the code only; the browser pane cannot emulate `prefers-reduced-motion`. Under reduced motion:

- the camera cuts between scenes instead of flying;
- the intro draw-in, SplitText and the pulse are skipped;
- the lens shows the full session statically;
- every scene's end state is applied.

## Acceptance questions

| # | Question | Verdict |
|---|---|---|
| 1 | Looks like a WordPress / template site? | **No.** It is one continuously surveyed map with field sheets. There are no card grids, hero banners or stock imagery. |
| 2 | One continuous narrative? | **Yes.** One map and one walked trail: trailhead → fork → routes → observation point → summit → ranges → cartouche → whole route. |
| 3 | Illustration meaningful? | **Yes.** Every mark has a meaning: altitude = depth of practice, the shortcut = tips and guaranteed returns, the camp = theory, the lookout = live sessions, the rope = mentorship, the ranges = financial services, hatching = higher-risk terrain. |
| 4 | Scenes evolve rather than fade in? | **Yes.** The camera flies, the trail inks progressively, and each scene has its own scrubbed mechanic (draw-on, lens, rope climb, region inking, cartouche). |
| 5 | Every scene about Berij? | **Yes.** Each scene carries one business message (see the tracker). |
| 6 | Services and courses clear? | **Yes.** Three programmes with the exact months and fees; four financial services, each with its own CTA. Mentors, certification and membership are listed. |
| 7 | Distinctive identity? | **Yes.** A cartographic language (contours, hachures, grid references, legend, cartouche) in Berij greens with a marigold trail. |
| 8 | Free of AI-template layouts? | **Yes.** The terrain is generated from Berij's own route data, not stock or AI imagery. |
| 9 | Motion smooth? | **Yes** in testing. One ScrollTrigger drives the camera; transforms only, with no pinning or scroll hijacking. *Not profiled on low-end devices.* |
| 10 | Mobile adapted? | **Yes.** Map-over-sheet layout, per-scene framing, retimed animations, no overflow. |
| 11 | Can visitors act? | **Partly.** There are CTAs in every scene, but they point to `#contact`, which has no real contact details yet (see gaps). |

## Open gaps (content Berij must supply)

- **Approved founder biography and portrait.** The brief referred to an approved biography, but none was supplied.
- **Contact details:** phone, email, address, WhatsApp. The CTAs need a real destination.
- **Mentor profiles, alumni community details, certification details, and membership / lifetime-access terms.**
- **Regulatory registrations** (SEBI RIA/PMS, AMFI ARN, IRDAI) for the advisory, PMS, mutual-fund and insurance offerings. Nothing is claimed on the page until these are supplied.

## Performance note

The prerendered HTML is ~530 KB (~205 KB gzipped), mostly the inline contour paths. d3-contour runs at build time only and is not in the client bundle.

If this weight matters, the next step would be to simplify the contour paths or move them into a cached external SVG.
