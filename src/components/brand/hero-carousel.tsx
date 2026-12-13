"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";
import { ArrowIcon } from "./brand";

type Slide = {
  id: string;
  label: string;
  image: string;
  alt: string;
  tone: "light" | "dark";
  /** moving mesh-gradient palette behind the art */
  mesh: string[];
  /** the same mesh for dark mode */
  meshDark: string[];
  /** cut-out size in px (transparent WebP, trimmed to the art) */
  w: number;
  h: number;
  title: React.ReactNode;
  sub: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const SLIDES: Slide[] = [
  {
    id: "learn",
    label: "Learn",
    image: "/media/hero/learn-cut.webp",
    alt: "A smiling learner in front of a green Berij graphic",
    tone: "light",
    mesh: ["#f6f4ef", "#cdeabb", "#f4f7e4", "#a6dc88", "#e6f3d6"],
    meshDark: ["#000000", "#06240f", "#010603", "#145a22", "#020d05"],
    w: 1197,
    h: 1179,
    title: (
      <>
        Trade with <span className="bj-em">knowledge,</span> not noise.
      </>
    ),
    sub: "Practical stock market training that helps you become a confident, independent and informed trader and investor.",
    primary: { label: "Explore courses", href: "#programs" },
    secondary: { label: "Book a consultation", href: "#contact" },
  },
  {
    id: "invest",
    label: "Mission",
    image: "/media/hero/mission-cut.webp",
    alt: "A learner celebrating in front of a laptop showing a rising chart",
    tone: "light",
    mesh: ["#f5f4ea", "#e0f3b0", "#f3f7e2", "#c4e98a", "#eaf5cf"],
    meshDark: ["#000000", "#1c3a06", "#020601", "#3c6b0c", "#050d02"],
    w: 1465,
    h: 941,
    title: (
      <>
        A financially aware, <span className="bj-em">fraud-resilient</span> India.
      </>
    ),
    sub: "Learn to read the market for yourself, so you can question promises that sound too good to be true.",
    primary: { label: "Why Berij", href: "#why" },
    secondary: { label: "Book a consultation", href: "#contact" },
  },
];

const DURATION = 7000;

/** Hero banner carousel (design system v1): full-bleed banner art + live HTML copy. */
export function HeroCarousel() {
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false); // waits for the intro loader
  const [still, setStill] = useState(false); // prefers-reduced-motion
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsed = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((n: number) => {
    elapsed.current = 0;
    setIndex((n + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => {
        setPlaying(false);
        setStill(true);
      });
      return () => cancelAnimationFrame(id);
    }
  }, []);

  // start once the intro curtain has lifted
  useEffect(() => {
    const html = document.documentElement;
    const check = () => {
      if (!html.classList.contains("vc-intro-running")) {
        setReady(true);
        return true;
      }
      return false;
    };
    if (check()) return;
    const mo = new MutationObserver(() => check() && mo.disconnect());
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    const safety = window.setTimeout(() => setReady(true), 6000);
    return () => {
      mo.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  // let the transparent header switch to light ink over dark banners
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.heroTone = SLIDES[index].tone;
    return () => {
      delete html.dataset.heroTone;
    };
  }, [index]);

  // progress + autoplay clock
  useEffect(() => {
    bars.current.forEach((b, i) => {
      if (b) b.style.transform = `scaleX(${i < index ? 1 : 0})`;
    });
    if (!ready || !playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const p = Math.min(1, elapsed.current / DURATION);
      const b = bars.current[index];
      if (b) b.style.transform = `scaleX(${p})`;
      if (p >= 1) {
        go(index + 1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [index, playing, ready, go]);

  return (
    <section
      className={`bj-hero ${ready ? "is-ready" : ""} ${playing ? "" : "is-paused"}`}
      aria-roledescription="carousel"
      aria-label="Berij highlights"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const s = touch.current;
        touch.current = null;
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="bj-hero__panel" data-tone={SLIDES[index].tone}>
        {SLIDES.map((s, i) => {
          const active = i === index;
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div
              key={s.id}
              className={`bj-slide ${active ? "is-active" : ""}`}
              data-tone={s.tone}
              data-slide={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}: ${s.label}`}
              aria-hidden={!active}
              inert={!active}
            >
              <div className="bj-slide__mesh" aria-hidden>
                <MeshGradient
                  colors={theme === "dark" ? s.meshDark : s.mesh}
                  distortion={1}
                  swirl={0.6}
                  grainMixer={0}
                  grainOverlay={0}
                  speed={active && !still ? 0.75 : 0}
                  maxPixelCount={1600 * 900}
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
              <HeroCracks />
              <div className="bj-slide__art">
                <div className="bj-slide__float">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    width={s.w}
                    height={s.h}
                    priority={i === 0}
                    loading="eager"
                    unoptimized
                  />
                </div>
              </div>
              <div className="bj-slide__copy">
                <Title className="bj-slide__title bj-slide__in" style={{ "--d": "0ms" } as React.CSSProperties}>
                  {s.title}
                </Title>
                <p className="bj-slide__sub bj-slide__in" style={{ "--d": "90ms" } as React.CSSProperties}>
                  {s.sub}
                </p>
                <div className="bj-slide__cta bj-slide__in" style={{ "--d": "180ms" } as React.CSSProperties}>
                  <a href={s.primary.href} className="bj-btn bj-slide__btn">
                    {s.primary.label}
                    <span className="bj-btn__icon">
                      <ArrowIcon />
                    </span>
                  </a>
                  <a
                    href={s.secondary.href}
                    className="bj-btn bj-btn--ghost bj-slide__btn bj-slide__secondary"
                  >
                    {s.secondary.label}
                  </a>
                </div>
              </div>
            </div>
          );
        })}

        <div className="bj-hero__controls">
          <div className="bj-hero__dots" role="tablist" aria-label="Choose a banner">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Banner ${i + 1}: ${s.label}`}
                className={`bj-hero__dot ${i === index ? "is-active" : ""}`}
                onClick={() => go(i)}
              >
                <span
                  ref={(el) => {
                    bars.current[i] = el;
                  }}
                />
              </button>
            ))}
          </div>
          <div className="bj-hero__nav">
            <span className="bj-hero__count" aria-hidden>
              {String(index + 1).padStart(2, "0")} <i>/ {String(SLIDES.length).padStart(2, "0")}</i>
            </span>
            <button
              type="button"
              className="bj-hero__round"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause banners" : "Play banners"}
            >
              {playing ? (
                <svg viewBox="0 0 16 16" aria-hidden>
                  <rect x="4.5" y="3.5" width="2.2" height="9" rx="1" fill="currentColor" />
                  <rect x="9.3" y="3.5" width="2.2" height="9" rx="1" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="M5.5 3.6v8.8c0 .5.5.8.9.5l6.6-4.4a.6.6 0 0 0 0-1L6.4 3.1c-.4-.3-.9 0-.9.5Z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button type="button" className="bj-hero__round" onClick={() => go(index - 1)} aria-label="Previous banner">
              <ArrowIcon className="bj-flip" />
            </button>
            <button type="button" className="bj-hero__round" onClick={() => go(index + 1)} aria-label="Next banner">
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      {/* anchor the course tiles grow from (see programs.tsx) — just under the hero */}
      <span data-hero-cta className="bj-hero__anchor" aria-hidden />
    </section>
  );
}

/**
 * The "coming apart" moment: after load, gaps in the page colour draw across the hero
 * box one after another and split it — artwork included — into separate pieces with
 * softly rounded corners. Sits above the art and below the copy; kept clear of the
 * text column on the left.
 * Coordinates live in a 1600×900 box stretched to the panel; strokes keep their width.
 * Rounding: the gap layer is blurred and re-thresholded, which fills the sharp wedge
 * between two meeting gaps, so every piece gets a ~4px rounded corner.
 */
const CRACKS = [
  "M784 -24 L784 300",     // top, straight down
  "M784 300 L528 924",     // down-left to the bottom, past the text column
  "M784 300 L1062 382",    // across to the right junction
  "M1062 382 L1196 -24",   // up-right to the top
  "M1062 382 L1286 924",   // down-right to the bottom
  "M1624 468 L1199 714",   // in from the right edge
  "M578 802 L724 924",     // small piece at the bottom
];

/* phones: no pieces — one horizontal gap separates the image part from the text part */
const CRACKS_TALL = ["M-24 40 L424 40"];

function CrackLayer({ id, cracks, vb, frame, className }: { id: string; cracks: string[]; vb: [number, number]; frame: string; className: string }) {
  return (
    <svg className={`bj-cracks ${className}`} viewBox={`0 0 ${vb[0]} ${vb[1]}`} preserveAspectRatio="none" aria-hidden focusable="false">
      <defs>
        <filter id={id} x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="b" />
          <feComponentTransfer in="b" result="t">
            <feFuncA type="linear" slope="14" intercept="-6.2" />
          </feComponentTransfer>
          <feFlood className="bj-cracks__flood" result="c" />
          <feComposite in="c" in2="t" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>
        <path className="bj-cracks__frame" d={frame} />
        {cracks.map((d, i) => (
          <path key={i} className="bj-cracks__gap" d={d} pathLength={1} style={{ ["--i" as string]: i }} />
        ))}
      </g>
    </svg>
  );
}

function HeroCracks() {
  const id = useId().replace(/:/g, "");
  return (
    <>
      <CrackLayer id={`bjcw${id}`} className="bj-cracks--wide" cracks={CRACKS} vb={[1600, 900]} frame="M0 0 H1600 V900 H0 Z" />
      <CrackLayer id={`bjct${id}`} className="bj-cracks--tall" cracks={CRACKS_TALL} vb={[400, 80]} frame="M0 0 V80 M400 0 V80" />
    </>
  );
}
