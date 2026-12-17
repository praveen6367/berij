import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowIcon, BrandLogo, BrandMark, BrandSpark } from "@/components/brand/brand";
import "./ds.css";

export const metadata: Metadata = {
  title: "Berij Design System v1",
  robots: { index: false, follow: false },
};

const GREENS = [
  ["50", "#eff3fc"], ["100", "#d8e1f8"], ["200", "#b0c2ef"], ["300", "#7e99e2"], ["400", "#5478d5"],
  ["500", "#2b5ad5"], ["600", "#1d45b7"], ["700", "#163591"], ["800", "#132a72"], ["900", "#11225b"], ["950", "#091232"],
] as const;

const NEUTRALS = [
  { name: "Ink", token: "--bj-ink", hex: "#0c0f1d", use: "Headings, dark panels", dark: true },
  { name: "Forest", token: "--bj-forest", hex: "#10122b", use: "Raised dark surface", dark: true },
  { name: "Ink 2", token: "--bj-ink-2", hex: "#3f4351", use: "Body text", dark: true },
  { name: "Ink 3", token: "--bj-ink-3", hex: "#66736A", use: "Captions, meta", dark: true },
  { name: "Paper", token: "--bj-paper", hex: "#F6F4EF", use: "Page background" },
  { name: "Paper 2", token: "--bj-paper-2", hex: "#EEEBE3", use: "Alternate band" },
  { name: "Mist", token: "--bj-mist", hex: "#e8edf1", use: "Green-tinted band" },
  { name: "White", token: "--bj-white", hex: "#FFFFFF", use: "Cards on paper" },
];

const ACCENTS = [
  { name: "Lime", token: "--bj-lime", hex: "#71dcfc", use: "Highlighter, stickers" },
  { name: "Amber", token: "--bj-amber", hex: "#F4B53F", use: "Ratings, ₹ callouts" },
  { name: "Sky", token: "--bj-sky", hex: "#A9D3F2", use: "Info, illustration" },
  { name: "Coral", token: "--bj-coral", hex: "#E5533D", use: "Risk notes, errors" },
];

const COURSES = [
  { tag: "Offline", title: "Stock Market Course — Offline", theory: "1 month theory", practical: "3 months practical", price: "₹35,000" },
  { tag: "Online", title: "Stock Market Course — Online", theory: "1 month theory", practical: "3 months practical", price: "₹25,000" },
  { tag: "Mentorship", title: "One-to-One Mentorship", theory: "3 months theory", practical: "9 months practical", price: "₹1,70,000" },
];

function Section({ id, title, intro, children }: { id: string; num?: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} className="ds-sec">
      <div className="ds-sec__head">
        <h2 className="bj-h2">{title}</h2>
        <p className="bj-lead">{intro}</p>
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  // internal reference: available while developing, a 404 on the live site
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="ds">
      {/* ---------- Top bar ---------- */}
      <header className="ds-top">
        <BrandLogo height={34} priority />
        <nav className="ds-top__nav" aria-label="Design system sections">
          <a href="#logo">Logo</a>
          <a href="#colour">Colour</a>
          <a href="#type">Type</a>
          <a href="#components">Components</a>
          <a href="#tokens">Tokens</a>
        </nav>
        <span className="bj-badge bj-badge--line">v1 · Dec 2026</span>
      </header>

      {/* ---------- Cover ---------- */}
      <div className="bj-panel bj-panel--ink ds-cover">
        <div className="ds-cover__glow" aria-hidden />
        <div className="ds-cover__in">
          <h1 className="bj-display">
            The Berij <span className="bj-em">design</span> system.
          </h1>
          <p className="bj-lead ds-cover__lead">
            One green, one ink, warm paper. Colour, type, components and tokens for rebuilding the homepage, one section at a time.
          </p>
          <div className="ds-row">
            <a className="bj-btn" href="#colour">Explore the palette <span className="bj-btn__icon"><ArrowIcon /></span></a>
            <a className="bj-btn bj-btn--light" href="#components">See components</a>
          </div>
        </div>
        <div className="ds-cover__ratio" aria-label="Colour usage ratio">
          <span style={{ flex: 60, background: "var(--bj-paper)" }}><b>Paper 60%</b></span>
          <span style={{ flex: 25, background: "#1d2139", color: "var(--bj-paper)" }}><b>Ink 25%</b></span>
          <span style={{ flex: 10, background: "var(--bj-green-500)" }}><b>Green 10%</b></span>
          <span style={{ flex: 5, background: "var(--bj-lime)" }} title="Accents 5%"><b>5%</b></span>
        </div>
      </div>

      <main className="bj-container">
        {/* ---------- 01 Logo ---------- */}
        <Section id="logo" num="01 — Logo" title="The official mark" intro="Always use the supplied logo file. Never redraw it, recolour the letters, or stretch it. The spark stays logo green on every background.">
          <div className="ds-logos">
            <figure className="ds-logo ds-logo--paper">
              <BrandLogo height={64} />
              <figcaption className="bj-small">Primary · ink on paper</figcaption>
            </figure>
            <figure className="ds-logo ds-logo--ink">
              <BrandLogo tone="white" height={64} />
              <figcaption className="bj-small">Reversed · white on ink</figcaption>
            </figure>
            <figure className="ds-logo ds-logo--mark">
              <BrandMark size={72} />
              <figcaption className="bj-small">Monogram · avatars, favicon</figcaption>
            </figure>
            <figure className="ds-logo ds-logo--mark ds-logo--ink">
              <BrandMark tone="white" size={72} />
              <figcaption className="bj-small">Monogram reversed</figcaption>
            </figure>
          </div>
          <ul className="ds-rules">
            <li><b>Clear space</b> at least the height of the spark on all sides.</li>
            <li><b>Minimum size:</b> 120 px wide on screen (monogram 24 px).</li>
            <li><b>Don&apos;t</b> place it on the green fill or on busy photos without a dark scrim.</li>
          </ul>
        </Section>

        {/* ---------- 02 Colour ---------- */}
        <Section id="colour" num="02 — Colour" title="One green, used with intent" intro="Berij Green comes straight from the logo spark. It's the brand's signal: buttons, highlights, data that's going up. Never use it for long text on light backgrounds; use Green 700 instead.">
          <div className="ds-hero-swatch">
            <div className="ds-hero-swatch__chip">
              <BrandSpark className="ds-hero-swatch__spark" />
              <div>
                <span className="bj-label">Primary</span>
                <h3 className="bj-h3">Berij Green</h3>
                <code>#2b5ad5 · --bj-green-500</code>
              </div>
            </div>
            <div className="ds-hero-swatch__notes">
              <p><span className="ds-pass">AA 7.2:1</span> Ink text on green: buttons and badges</p>
              <p><span className="ds-pass">AA 4.6:1</span> Green 700 text on paper: links and highlighted words</p>
              <p><span className="ds-fail">2.3:1</span> Green 500 text on paper: decoration only, never text</p>
            </div>
          </div>

          <div className="ds-scale">
            {GREENS.map(([step, hex]) => (
              <div key={step} className={`ds-scale__s ${Number(step) >= 700 ? "is-dark" : ""} ${step === "500" ? "is-key" : ""}`} style={{ background: hex }}>
                <b>{step}</b>
                <code>{hex}</code>
              </div>
            ))}
          </div>

          <h3 className="bj-h4 ds-sub">Neutrals</h3>
          <div className="ds-swatches">
            {NEUTRALS.map((c) => (
              <div key={c.token} className="ds-sw">
                <div className={`ds-sw__chip ${c.dark ? "is-dark" : ""}`} style={{ background: c.hex }} />
                <b>{c.name}</b>
                <code>{c.hex}</code>
                <span className="bj-small">{c.use}</span>
              </div>
            ))}
          </div>

          <h3 className="bj-h4 ds-sub">Accents <span className="bj-small">— sparingly, like stickers</span></h3>
          <div className="ds-swatches ds-swatches--4">
            {ACCENTS.map((c) => (
              <div key={c.token} className="ds-sw">
                <div className="ds-sw__chip" style={{ background: c.hex }} />
                <b>{c.name}</b>
                <code>{c.hex}</code>
                <span className="bj-small">{c.use}</span>
              </div>
            ))}
          </div>

          <h3 className="bj-h4 ds-sub">Surfaces in use</h3>
          <div className="ds-surfaces">
            <div className="ds-surf" style={{ background: "var(--bj-paper)" }}><span className="bj-label">Paper</span><p>Default page canvas</p></div>
            <div className="ds-surf" style={{ background: "var(--bj-mist)" }}><span className="bj-label">Mist</span><p>Feature bands</p></div>
            <div className="ds-surf ds-surf--card"><span className="bj-label">White card</span><p>Content on paper</p></div>
            <div className="ds-surf" style={{ background: "var(--bj-ink)", color: "var(--bj-paper)" }}><span className="bj-label">Ink panel</span><p>Hero, CTA, footer</p></div>
            <div className="ds-surf" style={{ background: "var(--bj-green-500)" }}><span className="bj-label">Green</span><p>One moment per page</p></div>
          </div>
        </Section>

        {/* ---------- 03 Typography ---------- */}
        <Section id="type" num="03 — Typography" title="Bold, geometric, human" intro="Two typefaces, no decoration. Plus Jakarta Sans echoes the geometric letters of the logotype; Inter keeps body text easy to read. Emphasis inside a headline uses colour, never italics or a second display font. Headings stand on their own, with no small label above them.">
          <div className="ds-fonts">
            <div className="ds-font"><span className="ds-font__aa" style={{ fontFamily: "var(--bj-font-display)", fontWeight: 800 }}>Aa</span><b>Plus Jakarta Sans</b><span className="bj-small">Display &amp; headings · 700 / 800</span></div>
            <div className="ds-font"><span className="ds-font__aa" style={{ fontFamily: "var(--bj-font-display)", fontWeight: 600 }}>Aa <span className="bj-em">Aa</span></span><b>Colour emphasis</b><span className="bj-small">Same typeface, Green 700 / Green 400 on dark</span></div>
            <div className="ds-font"><span className="ds-font__aa" style={{ fontFamily: "var(--bj-font-body)", fontWeight: 500 }}>Aa</span><b>Inter</b><span className="bj-small">Body, UI, labels · 400 / 500 / 600</span></div>
          </div>

          <div className="ds-type">
            <div className="ds-type__row"><code>Display · 52–120</code><p className="bj-display">Learn the <span className="bj-em">market.</span></p></div>
            <div className="ds-type__row"><code>H1 · 40–76</code><p className="bj-h1">Trade with knowledge, not noise.</p></div>
            <div className="ds-type__row"><code>H2 · 32–54</code><p className="bj-h2">Choose your <span className="bj-mark">learning path</span></p></div>
            <div className="ds-type__row"><code>H3 · 24–32</code><p className="bj-h3">Theory first, then live practice</p></div>
            <div className="ds-type__row"><code>H4 · 20</code><p className="bj-h4">What you&apos;ll learn</p></div>
            <div className="ds-type__row"><code>Lead · 18–21</code><p className="bj-lead">Practical stock market education that helps you become a confident, independent and informed trader and investor.</p></div>
            <div className="ds-type__row"><code>Body · 16</code><p className="bj-body">Each programme starts with structured theory and moves into supervised practice, so every concept is applied before you move on.</p></div>
            <div className="ds-type__row"><code>Label · 12</code><p className="bj-label">Form labels, table headers, meta</p></div>
          </div>
        </Section>

        {/* ---------- 04 Components ---------- */}
        <Section id="components" num="04 — Components" title="Building blocks" intro="Rounded buttons with one slanted edge that pair along a shared diagonal, soft cards, badges and an occasional tilted sticker.">
          <div className="ds-comp">
            <div className="ds-comp__box">
              <span className="bj-label ds-comp__t">Buttons</span>
              <div className="ds-row">
                <a className="bj-btn" href="#components">Enrol now <span className="bj-btn__icon"><ArrowIcon /></span></a>
                <a className="bj-btn bj-btn--dark" href="#components">Talk to us <span className="bj-btn__icon"><ArrowIcon /></span></a>
                <a className="bj-btn bj-btn--ghost" href="#components">View syllabus</a>
              </div>
              <div className="ds-row">
                <a className="bj-btn bj-btn--sm" href="#components">Small <span className="bj-btn__icon"><ArrowIcon /></span></a>
                <a className="bj-btn bj-btn--sm bj-btn--ghost" href="#components">Secondary</a>
                <a className="bj-link" href="#components">Text link →</a>
              </div>
            </div>
            <div className="ds-comp__box ds-comp__box--ink">
              <span className="bj-label ds-comp__t">On dark</span>
              <div className="ds-row">
                <a className="bj-btn" href="#components">Enrol now <span className="bj-btn__icon"><ArrowIcon /></span></a>
                <a className="bj-btn bj-btn--light" href="#components">Contact</a>
              </div>
            </div>
            <div className="ds-comp__box">
              <span className="bj-label ds-comp__t">Badges &amp; stickers</span>
              <div className="ds-row">
                <span className="bj-badge"><span className="bj-badge__dot" />Live batch</span>
                <span className="bj-badge bj-badge--lime">New</span>
                <span className="bj-badge bj-badge--amber">★ Google reviews</span>
                <span className="bj-badge bj-badge--sky">Online</span>
                <span className="bj-badge bj-badge--ink">Mentorship</span>
                <span className="bj-badge bj-badge--line">Offline</span>
              </div>
              <div className="ds-row"><span className="bj-sticker"><BrandSpark className="ds-ico" /> Theory + practical</span></div>
            </div>
            <div className="ds-comp__box">
              <span className="bj-label ds-comp__t">Form field</span>
              <div className="bj-field">
                <label htmlFor="ds-name">Your name</label>
                <input id="ds-name" className="bj-input" placeholder="Full name" />
              </div>
            </div>
          </div>

          <h3 className="bj-h4 ds-sub">Course card</h3>
          <div className="ds-courses">
            {COURSES.map((c, i) => (
              <article key={c.tag} className={`bj-card bj-card--hover ds-course ${i === 2 ? "bj-card--ink" : ""}`}>
                <div className="ds-course__top">
                  <span className={`bj-badge ${i === 2 ? "bj-badge--lime" : i === 1 ? "bj-badge--sky" : ""}`}>{c.tag}</span>
                  <BrandSpark className="ds-course__spark" />
                </div>
                <h4 className="bj-h3">{c.title}</h4>
                <ul className="ds-course__list">
                  <li>{c.theory}</li>
                  <li>{c.practical}</li>
                </ul>
                <div className="ds-course__foot">
                  <div><span className="bj-small">Fee</span><b className="ds-course__price">{c.price}</b></div>
                  <a className={`bj-btn bj-btn--sm ${i === 2 ? "" : "bj-btn--dark"}`} href="#components">Enrol <span className="bj-btn__icon"><ArrowIcon /></span></a>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* ---------- 05 Tokens ---------- */}
        <Section id="tokens" num="05 — Tokens" title="Space, radius, depth, motion" intro="Everything lives in src/styles/berij-tokens.css as --bj-* variables. Use these values instead of new hard-coded ones.">
          <div className="ds-tok">
            <div className="ds-tok__box">
              <span className="bj-label ds-comp__t">Spacing · 4-pt</span>
              {[4, 8, 12, 16, 24, 32, 48, 64, 96, 128].map((s, i) => (
                <div key={s} className="ds-space"><code>s-{i + 1}</code><span style={{ width: s }} /><code>{s}</code></div>
              ))}
            </div>
            <div className="ds-tok__box">
              <span className="bj-label ds-comp__t">Radius</span>
              <div className="ds-radii">
                {[["xs", 6], ["sm", 10], ["md", 16], ["lg", 24], ["xl", 36], ["pill", 999]].map(([n, r]) => (
                  <div key={n} className="ds-radius"><span style={{ borderRadius: Number(r) }} /><code>{n} · {r === 999 ? "pill" : `${r}px`}</code></div>
                ))}
              </div>
              <span className="bj-label ds-comp__t">Elevation</span>
              <div className="ds-shadows">
                {["--bj-shadow-1", "--bj-shadow-2", "--bj-shadow-3", "--bj-glow"].map((s) => (
                  <div key={s} style={{ boxShadow: `var(${s})` }}><code>{s.replace("--bj-", "")}</code></div>
                ))}
              </div>
            </div>
            <div className="ds-tok__box">
              <span className="bj-label ds-comp__t">Motion</span>
              <ul className="ds-motion">
                <li><code>ease-out</code> cubic-bezier(.22,1,.36,1): reveals, hovers</li>
                <li><code>ease-in-out</code> cubic-bezier(.65,0,.35,1): scroll scenes</li>
                <li><code>spring</code> cubic-bezier(.34,1.56,.64,1): stickers, small pops</li>
                <li><code>160 / 280 / 520 ms</code> micro / UI / section</li>
                <li>Honour <code>prefers-reduced-motion</code>.</li>
              </ul>
            </div>
          </div>
        </Section>
      </main>

      <footer className="bj-panel bj-panel--ink ds-foot">
        <BrandLogo tone="white" height={30} />
        <span className="bj-small">Internal reference, not linked from the site.</span>
      </footer>
    </div>
  );
}
