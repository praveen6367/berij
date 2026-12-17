"use client";

import { useEffect, useRef, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { gsap } from "gsap";
import { reviews } from "@/content/berij";
import { roundedPath } from "@/components/noir/programs";

const HOLD = 7000;
/** the hero's dark-slide mesh */
const MESH = ["#000000", "#050b29", "#010107", "#112567", "#01040f"];

/* the panel lives on a 1080 × 560 frame; its top edge sits at y = TOP and it runs off the section's bottom */
const VW = 1080, VH = 560, TOP = 70;
const PH = VH - TOP + 60;
const SLANT = PH * Math.tan((7 * Math.PI) / 180);
/** the course cards' silhouette: rounded corners, both sides leaning "/" */
const PANEL = roundedPath(VW - 40, PH, SLANT, SLANT, 44);
/** outlines of the same shape, a step larger each time */
const RIPPLES = Array.from({ length: 4 }, (_, i) => {
  const k = 34 + i * 34;
  return { k, d: roundedPath(VW - 40 + k * 2, PH + k * 2, SLANT, SLANT, 44 + k * 0.6) };
});
/** reviewers sit evenly along the top edge */
const SEAT = (i: number, n: number) => 20 + SLANT + 110 + (i * (VW - 40 - SLANT - 220)) / (n - 1);

/** stand-in portraits (Unsplash), one per reviewer, matched by first name; see public/media/reviews/CREDITS.md */
const photo = (name: string) => `/media/reviews/${name.split(" ")[0].toLowerCase()}.webp`;
const TONES = ["#71dcfc", "#446bce", "#57b4eb", "#a4eafe", "#2b5ad5", "#71c8f1"];

/** Google reviews: a panel in the course-card shape rises from the bottom edge; reviewers sit evenly along its top. */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState(false);
  const n = reviews.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // advance on a timer while visible and not hovered; a click restarts the count
  useEffect(() => {
    if (!live || paused) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % n), HOLD);
    return () => window.clearTimeout(t);
  }, [live, paused, n, active]);

  // reveal once
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.from(".bjt-head > *", { opacity: 0, y: 26, filter: "blur(10px)", duration: 1.1, stagger: 0.1 })
        .from(".bjt-panel", { yPercent: 30, opacity: 0, duration: 1.6 }, 0.15)
        .from(".bjt-ripples", { opacity: 0, duration: 1.6 }, 0.5)
        .from(".bjt-av__in", { opacity: 0, scale: 0, duration: 1, stagger: 0.08, ease: "back.out(2)" }, 0.6)
        .from(".bjt-center", { opacity: 0, y: 30, duration: 1.1 }, 0.75);
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io?.disconnect(); } }, { threshold: 0.25 });
      io.observe(el);
    }, el);
    return () => { io?.disconnect(); ctx.revert(); };
  }, []);

  const r = reviews[active];
  const words = `“${r.text}”`.split(" ");

  return (
    <section ref={root} className="bjt" aria-labelledby="bjt-title">
      <div className="bjt-mesh" aria-hidden>
        <MeshGradient colors={MESH} distortion={1} swirl={0.6} grainMixer={0} grainOverlay={0} speed={live ? 0.6 : 0} maxPixelCount={1600 * 900} style={{ width: "100%", height: "100%" }} />
      </div>

      <div className="bjt-head">
        <h2 id="bjt-title">In their <span className="bj-em">own words.</span></h2>
        <p>Unedited Google reviews from people who learned with Berij.</p>
      </div>

      <div className="bjt-stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <svg className="bjt-ripples" viewBox={`0 0 ${VW} ${VH}`} aria-hidden>
          {RIPPLES.map(({ k, d }, i) => (
            <path key={i} d={d} transform={`translate(${20 - k} ${TOP - k})`} style={{ animationDelay: `${i * -1.4}s` }} />
          ))}
        </svg>
        <svg className="bjt-panel" viewBox={`0 0 ${VW} ${VH}`} aria-hidden><path d={PANEL} transform={`translate(20 ${TOP})`} /></svg>

        {/* a short light just inside the top edge glides along to sit under whoever is speaking */}
        <span className="bjt-pointer" style={{ left: `${((SEAT(active, n) / VW) * 100).toFixed(2)}%`, top: `${(((TOP + 16) / VH) * 100).toFixed(2)}%` }} aria-hidden />

        <figure className="bjt-center" aria-live="polite">
          <div className="bjt-me" key={`me-${active}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo(r.name)} alt="" width={200} height={200} />
          </div>
          <div className="bjt-stars" key={`s-${active}`} aria-label="Five-star Google review">★★★★★</div>
          <blockquote key={`q-${active}`}>
            {words.map((w, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}>{w} </span>
            ))}
          </blockquote>
          <figcaption key={`c-${active}`}><b>{r.name}</b><span>Google review</span></figcaption>
        </figure>

        <div className="bjt-arc">
          {reviews.map((x, i) => {
            const on = i === active;
            return (
              <button
                key={x.name}
                type="button"
                className={`bjt-av${on ? " is-on" : ""}`}
                style={{
                  "--tone": TONES[i % TONES.length],
                  "--x": `${((SEAT(i, n) / VW) * 100).toFixed(2)}%`,
                  "--y": `${((TOP / VH) * 100).toFixed(2)}%`,
                } as React.CSSProperties}
                onClick={() => setActive(i)}
                aria-label={`Read ${x.name}'s review`}
                aria-pressed={on}
              >
                <span className="bjt-av__in">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo(x.name)} alt="" width={200} height={200} loading="lazy" />
                </span>
                {on && !paused && (
                  <svg className="bjt-timer" viewBox="0 0 40 40" key={`t-${active}`} aria-hidden><circle cx="20" cy="20" r="19" pathLength={1} /></svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
