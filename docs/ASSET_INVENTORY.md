# Berij — Ditto asset inventory (round 4)

Source: the four Ditto projects in `references/ditto/` (all generated with Ditto `mode: single, styling: tailwind, framework: next`).
Twain was never captured (Ditto `collectPage timeout vp375`; a retry, job `3c629707…`, was still running when this was written).
DeepBook was refused by Ditto because its robots.txt opts out of automated access, so there are no files for it.

## 1. What each clone contains

| Clone | Files | Images | SVG | Video | Lottie | Fonts | Sections generated |
|---|---|---|---|---|---|---|---|
| finozest-home-one | 175 | 63 (webp/png/avif) | 29 | — | 2 | 27 woff2 + 1 ttf | navbar, hero, logo-cloud, receive-payments, fell-the-best, trusted-by, cta |
| finozest-home-three | 162 | 47 | 30 | — | 4 | 27 woff2 + 1 ttf | navbar, hero, logo-cloud, finozest (split headline), product-grid, stay-transparent, fell-the-best, trusted-by, cta |
| marcofi | 257 | 18 (png/jpg) | 2 | — | — | 91 woff2 | navbar, hero, financial-infrastructure, three-steps, product-grid (sticky panels), what-changes-when, companies-with-real, fridays-are-tight, collect-convert, stop-running |
| osborne | 319 | 230 (mostly a 180-frame webp sequence) | 2 | 6 mp4 + 5 webm | 3 | 3 | hero, logo-cloud, feature-grid, gallery-showcase |

Ditto runtime code in each clone: `src/app/ditto/DittoMotion.tsx` (replays captured reveals, WAAPI, marquees and text rotators keyed by `data-cid`), `DittoLottie.tsx` (lottie-web loader), `DittoWire.tsx` (tabs, accordions, carousels), `DropdownMenu.tsx`.

## 2. Assets reused in Berij

| Asset | Source | Original path | Berij path | Type | Used in | Licence status |
|---|---|---|---|---|---|---|
| iPhone frame (transparent screen) | Finozest | `finozest-home-one/public/assets/cloned/images/2cf65fe49bf6.webp` | `public/ref/finozest/iphone-frame.webp` | Image | Learn → one-to-one mentorship (live call UI inside) | Finozest template licence (see §5) |
| Laptop on marble table | Finozest | `finozest-home-one/public/assets/cloned/images/18709b5a67a9.webp` | `public/ref/finozest/laptop-marble.webp` | Image | Learn → online training (Berij lesson screen mapped onto the screen with a measured `matrix3d` homography) | Finozest template licence |
| Tall gradient | Finozest | `finozest-home-one/public/assets/cloned/images/7154224dae4d.webp` | `public/ref/finozest/gradient-tall.webp` | Image | Hero panel, founder portrait slot (re-toned with `mix-blend-mode`) | Finozest template licence |
| Wide gradient band | Finozest | `finozest-home-one/public/assets/cloned/images/942b766f7473.webp` | `public/ref/finozest/gradient-band.webp` | Image | Live window backdrop, closing CTA band | Finozest template licence |
| Grid texture | Finozest | `finozest-home-one/public/assets/cloned/images/2d9094975af2.webp` | `public/ref/finozest/grid-texture.webp` | Texture | Over every duotone panel | Finozest template licence |
| Hatch texture | Finozest | `finozest-home-one/public/assets/cloned/images/3ef11c9276fd.webp` | `public/ref/finozest/hatch.webp` | Texture | Copied but not yet used; candidate for the classroom panel | Finozest template licence |
| Wallet Lottie ("Wallwt": lock, wallet, notes) | Finozest | `finozest-home-three/public/assets/cloned/lottie/116092427f45.json` | `public/ref/finozest/wallet.json` | Lottie | Invest & protect, scrubbed by scroll (it closes and locks by "Insurance") | Finozest template licence |
| Trading-room high-five photo | Marco | `marcofi/public/assets/cloned/images/381b2ceca4e6.png` | `public/ref/marco/team-teal.png` | Photo | Learn → offline training | **Proprietary: dev comp only** |
| Archive office photo | Marco | `marcofi/public/assets/cloned/images/3f12513e4474.jpeg` | `public/ref/marco/old-office.jpeg` | Photo | Why Berij → "without structure" column | **Proprietary: dev comp only** |
| Teal crop | Marco | `marcofi/public/assets/cloned/images/0782cc496aa8.png` | `public/ref/marco/team-teal-crop.png` | Photo | Copied; too low-resolution (512×323) to use | Proprietary |
| Open Sauce One 400/500/600 | Marco | `marcofi/…/fonts/ed2e8f9b3eed.woff2`, `f71f21caf824.woff2`, `9503a665a18a.woff2` | `public/fonts/OpenSauceOne-*.woff2` | Font | All display type | SIL OFL 1.1 |
| Fragment Mono | Marco | `marcofi/…/fonts/` (latin subset) | `public/fonts/FragmentMono-Regular.woff2` | Font | Labels | SIL OFL 1.1 |
| Inter | Marco + Finozest | many subset files | `next/font/google` | Font | All text | SIL OFL 1.1; loaded from Google because the captured files are partial unicode-range subsets |

### Dev-comp mechanism
`SHOW_COMPS` in `src/components/home/media.tsx` shows Marco photos only in `next dev` (or with `NEXT_PUBLIC_REFERENCE_COMPS=1`). Each comp carries a visible "Comp · marcofi.com · replace with Berij photo" tag. Production builds swap them for the Berij duotone automatically. Marco photography must never be deployed.

## 3. Implementation reused (patterns and values from the generated code)

| Pattern | Source file | What was taken | Berij file |
|---|---|---|---|
| Sticky product panels | `marcofi/src/app/sections/product-grid-section.tsx` | `sticky top-25/30`, rounded-3xl panels with copy left (~32%) and media right, panels stacking over each other | `learn.tsx` |
| Section badge | same file (`rounded-[10px] h-7 px-2.5` pill + 8px square dot `rounded-[3px]`) | Exact shape and spacing | `shell.tsx` `Badge` |
| Type scale | Marco headings: `text-6xl leading-15 tracking-[-1px]` / `text-5xl leading-[3.125rem] tracking-[-1px]` / `text-[1.75rem] leading-[2.25rem]` / 16/22 body | 60–64 / 48 / 28 / 16 scale, medium weight, negative tracking | `berij.css` `.h1 .h2 .h3` |
| Before/after comparison | `marcofi/…/what-changes-when-section.tsx` | Two-column without/with structure | `shift.tsx` |
| Capsule nav | `marcofi/…/navbar.tsx` | Floating white pill, logo, links, dark CTA | `shell.tsx` `Nav` |
| Lottie loading | `*/src/app/ditto/DittoLottie.tsx` | `lottie-web`, svg renderer, `xMidYMid meet`, reveal on `DOMLoaded` | `media.tsx` `WalletLottie` (scroll-scrubbed instead of autoplay) |
| Marquee | `DittoMotion.tsx` marquee replay (translateX loop over one duplicated copy) | Same technique in CSS | `hero.tsx` ticker |
| Split headline, rising window | `finozest-home-three/…/finozest-section.tsx` (`matrix(1.4…)` headline) and live-site inspection | Words part and a window grows in the gap | `live.tsx` |
| Character fill | Finozest home-three (live inspection) | Per-character colour scrub | `closing.tsx` `Founder` |

Not reused: the generated section JSX itself. It is Tailwind with per-breakpoint pixel heights captured from the original pages (for example `h-[127.6rem] max-md:h-[176.2875rem]`) and keyed to `data-cid` runtime specs. It cannot hold different content without breaking, and adding Tailwind would mean a second styling system.

## 4. Assets rejected, and why

| Asset group | Source | Reason |
|---|---|---|
| Credit cards (VISA/Payday/black card renders, ~20 files) | Finozest | Exactly the "floating financial card" look the brief bans |
| Dashboards, transaction lists, balance widgets, phone UIs with $ amounts (~30 files) | Finozest | Banned dashboard look; USD fintech product UI |
| Stock avatars and portraits (`429178383526`, `d20e32064764`, `d2929f650d2f`, `6aa2d1dfa50e`, etc.) | Finozest | Would imply real Berij students or testimonials that don't exist |
| Coin Lottie (euro/dollar/yen), trophy Lottie, confetti Lottie, payment-success Lottie | Finozest | Coins are foreign currencies; trophy and confetti read as cheap coaching; no form flow yet for the success tick |
| Template showcase collages (`5229fe2d88af.avif`, `87e9d63249a8`, `e0d88eb843de`) | Finozest | Screenshots of the template itself |
| People photos (`1f937c1a6238`, `3fc60d0dbf46`, `e44077e7c029`) | Marco | Real people tied to Marco; using them for Berij would be misleading |
| Photos with Marco UI baked in ("$482,230.00", "Global Account", Marco virtual card) | Marco | Marco branding and product UI burned into the pixels |
| Image sequence (180 frames), product videos (11 mp4/webm), flow-meter renders | Osborne | Osborne's own industrial products (pipe skids, flow meters); unrelated to Berij, proprietary |
| Team portraits, partner logos (Bpifrance, Dauphine, OVHcloud…) | Osborne | Real people and third-party trademarks |
| Osborne Lotties (engineer, specifications) | Osborne | Osborne-specific product storytelling |
| Satoshi (ITF), Sequel Sans (OGJ), Elios (ATK), LCDDot | Marco / Finozest / Osborne | Licences don't allow redistribution, or the font is off-brand |

## 5. Before launch
1. **Buy the Finozest template licence** on the Webflow marketplace and confirm its terms cover image and Lottie use outside Webflow. If they don't, replace the seven Finozest files listed above.
2. **Replace both Marco comps** with Berij photography: a classroom session, and a "before" image for the comparison.
3. **Delete `public/ref/marco/` before any deployment.** Production pages never reference it, but Next serves everything in `public/`.
4. Supply the founder portrait. The slot currently shows the duotone and the label "Portrait to be supplied".
