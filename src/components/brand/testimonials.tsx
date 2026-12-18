"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/content/berij";

const HOLD = 6500;

/** stand-in portraits, one per reviewer, matched by first name; see public/media/reviews/CREDITS.md */
const photo = (name: string) => `/media/reviews/${name.split(" ")[0].toLowerCase()}.webp`;

/** Cohesive Berij blue glass shades — one per slide, no random off-brand colours. */
const CARD_THEMES = [
  { glass: "rgba(22, 53, 145, 0.30)", border: "rgba(113, 220, 252, 0.24)", accent: "#71dcfc", pill: "#71dcfc" },
  { glass: "rgba(43, 90, 213, 0.28)", border: "rgba(164, 234, 254, 0.26)", accent: "#a4eafe", pill: "#57b4eb" },
  { glass: "rgba(19, 42, 114, 0.34)", border: "rgba(126, 153, 226, 0.26)", accent: "#7e99e2", pill: "#2b5ad5" },
  { glass: "rgba(29, 69, 183, 0.28)", border: "rgba(113, 200, 241, 0.26)", accent: "#71c8f1", pill: "#71dcfc" },
  { glass: "rgba(17, 34, 91, 0.36)", border: "rgba(169, 211, 242, 0.24)", accent: "#a9d3f2", pill: "#5478d5" },
  { glass: "rgba(32, 74, 178, 0.28)", border: "rgba(143, 176, 255, 0.26)", accent: "#8fb0ff", pill: "#2b5ad5" },
] as const;

/**
 * Client & student reviews: compact two-column showcase card (no logo),
 * distinct colour palette per card, Instagram-Stories progress indicator,
 * and prev/next controls.
 */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const n = reviews.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), HOLD);
    return () => window.clearTimeout(t);
  }, [live, n, active]);

  const prev = () => setActive((a) => (a - 1 + n) % n);
  const next = () => setActive((a) => (a + 1) % n);

  const r = reviews[active];
  const theme = CARD_THEMES[active % CARD_THEMES.length];

  return (
    <section
      ref={root}
      id="reviews"
      className={`bjrev ${live ? "is-in" : ""}`}
      aria-labelledby="bjrev-title"
    >
      <div className="bjrev-head">
        <h2 id="bjrev-title">
          What our <span className="bj-em">clients say</span>
        </h2>
        <span className="bjrev-bar" aria-hidden />
      </div>

      <div
        className="bjrev-card"
        style={
          {
            "--card-glass": theme.glass,
            "--card-border": theme.border,
            "--card-acc": theme.accent,
            "--card-pill": theme.pill,
            "--hold": `${HOLD}ms`,
          } as React.CSSProperties
        }
      >
        <div className="bjrev-grid">
          <div className="bjrev-left">
            <div className="bjrev-photo" key={`photo-${active}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo(r.name)} alt={r.name} width={280} height={280} />
            </div>
            <div className="bjrev-who" key={`who-${active}`}>
              <strong>{r.name}</strong>
              <span>Verified Google Review</span>
            </div>
          </div>

          <div className="bjrev-right" aria-live="polite">
            <div className="bjrev-stars" aria-label="Five-star review">
              ★★★★★
            </div>
            <blockquote className="bjrev-quote" key={`quote-${active}`}>
              “{r.text}”
            </blockquote>
          </div>
        </div>

        <div className="bjrev-foot">
          <div className="bjrev-dots" role="tablist" aria-label="Choose a review">
            {reviews.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-label={`Review by ${item.name}`}
                  className={`bjrev-dot${on ? " is-on" : ""}`}
                  onClick={() => setActive(i)}
                >
                  {on && <span key={`fill-${active}`} className="bjrev-dot__fill" aria-hidden />}
                </button>
              );
            })}
          </div>

          <div className="bjrev-nav">
            <button type="button" className="bjrev-arrow" onClick={prev} aria-label="Previous review">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" className="bjrev-arrow" onClick={next} aria-label="Next review">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
