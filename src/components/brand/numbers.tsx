"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/content/berij";

gsap.registerPlugin(ScrollTrigger);

/* short context for each published figure (figures to be confirmed with Berij before launch) */
const NOTES: Record<string, string> = {
  "Team members": "Behind every class, session and service.",
  "Students trained": "In the classroom and online.",
  "Satisfied clients": "Across our courses and services.",
  "Active traders": "Now taking their own market decisions.",
};

const OFFERS = [
  { title: ["Classroom", "in Kolhapur"], icon: "room" },
  { title: ["Live online", "batch"], icon: "live" },
  { title: ["One-to-one", "mentorship"], icon: "mentor" },
  { title: ["Lifetime", "course updates"], icon: "update" },
] as const;

const TICKS = 96;

type Geo = { w: number; h: number; cx: number; cy: number; r: number; arcs: { x0: number; y: number; x1: number }[] };

/**
 * Berij in numbers: figures on the left run into a half dial; what Berij offers
 * sits on the right over a soft green glow.
 */
export function Numbers() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const ready = geo !== null;

  // measure: dial sits just left of the cards; each figure gets a line to the dotted arc
  useLayoutEffect(() => {
    const st = stage.current;
    if (!st) return;
    const measure = () => {
      const box = st.getBoundingClientRect();
      const cards = st.querySelector<HTMLElement>(".bjn-offers");
      if (!cards || window.innerWidth < 1000) { setGeo(null); return; }
      const cb = cards.getBoundingClientRect();
      const h = box.height, w = box.width;
      const r = Math.min(h * 0.4, 196);
      const cx = cb.left - box.left - Math.min(120, w * 0.1), cy = h / 2;
      const ra = r * 1.2;
      const arcs = Array.from(st.querySelectorAll<HTMLElement>("[data-stat-anchor]")).map((a) => {
        const b = a.getBoundingClientRect();
        const y = b.top + b.height / 2 - box.top;
        const dy = Math.max(-ra, Math.min(ra, y - cy));
        return { x0: b.right - box.left + 28, y, x1: cx - Math.sqrt(ra * ra - dy * dy) };
      });
      setGeo({ w, h, cx, cy, r, arcs });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(st);
    return () => ro.disconnect();
  }, []);

  // entrance, once the geometry is drawn
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>("[data-count-to]");
      if (reduce) return;
      // play when the figures are actually on screen; an observer is immune to layout shifts above
      const tl = gsap.timeline({ paused: true });
      tl.from(".bjn-head > *", { opacity: 0, y: 18, filter: "blur(8px)", stagger: 0.08, duration: 0.9, ease: "power3.out" })
        .from(".bjn-tick", { opacity: 0, stagger: { each: 0.012, from: "start" }, duration: 0.4, ease: "power1.out" }, 0.1)
        .fromTo(".bjn-arc", { strokeDashoffset: 900 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0.2)
        .from(".bjn-core, .bjn-glow", { opacity: 0, scale: 0.85, transformOrigin: "50% 50%", duration: 1.4, ease: "power2.out" }, 0.1)
        .from(".bjn-stat", { opacity: 0, y: 22, stagger: 0.12, duration: 0.8, ease: "power3.out" }, 0.25)
        .fromTo(".bjn-link", { strokeDashoffset: 600 }, { strokeDashoffset: 0, stagger: 0.12, duration: 1.1, ease: "power2.out" }, 0.55)
        .from(".bjn-dot", { scale: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.5, ease: "back.out(3)" }, 1.2)
        .from(".bjn-offer", { opacity: 0, x: 40, filter: "blur(6px)", stagger: 0.1, duration: 0.9, ease: "power3.out" }, 0.4)
        .from(".bjn-offer__icon", { scale: 0.4, opacity: 0, stagger: 0.1, duration: 0.6, ease: "back.out(2.4)" }, 0.8);
      counters.forEach((n, i) => {
        const to = Number(n.dataset.countTo), dec = Number(n.dataset.dec), o = { v: 0 };
        n.textContent = (0).toFixed(dec);
        tl.to(o, { v: to, duration: 2, ease: "expo.out", onUpdate: () => { n.textContent = o.v.toFixed(dec); } }, 0.35 + i * 0.12);
      });
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io?.disconnect(); } }, { threshold: 0.35 });
      io.observe(stage.current ?? el);
    }, el);
    return () => { io?.disconnect(); ctx.revert(); };
  }, [ready]);

  return (
    <section ref={root} className="bjn" aria-labelledby="bjn-title">
      <div className="bjn-head">
        <h2 id="bjn-title">Built one student <span className="bj-em">at a time.</span></h2>
        <span className="bjn-ring" aria-hidden />
      </div>

      <div ref={stage} className="bjn-stage">
        {geo && (
          <svg className="bjn-art" viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
            <defs>
              <radialGradient id="bjn-core" cx="0.62" cy="0.5" r="0.62">
                <stop offset="0" stopColor="#e9f8e3" />
                <stop offset="0.55" stopColor="#a9e09c" />
                <stop offset="1" stopColor="#4cbf5b" />
              </radialGradient>
              <clipPath id="bjn-half"><rect x="0" y="0" width={geo.cx} height={geo.h} /></clipPath>
            </defs>
            <g clipPath="url(#bjn-half)">
              <circle className="bjn-core" cx={geo.cx} cy={geo.cy} r={geo.r * 0.7} fill="url(#bjn-core)" />
              {Array.from({ length: TICKS }, (_, i) => {
                const a = Math.PI / 2 + (i / (TICKS - 1)) * Math.PI; // top → left → bottom
                const c = Math.cos(a), s = Math.sin(a);
                return (
                  <line
                    key={i}
                    className="bjn-tick"
                    style={{ animationDelay: `${(i / TICKS) * 3.6}s` }}
                    x1={geo.cx + c * geo.r * 0.74} y1={geo.cy - s * geo.r * 0.74}
                    x2={geo.cx + c * geo.r} y2={geo.cy - s * geo.r}
                  />
                );
              })}
              <g className="bjn-arc-spin" style={{ transformOrigin: `${geo.cx}px ${geo.cy}px` }}>
                <circle className="bjn-arc" cx={geo.cx} cy={geo.cy} r={geo.r * 1.2} />
              </g>
            </g>
            {geo.arcs.map((a, i) => (
              <g key={i}>
                <path className="bjn-link" d={`M${a.x0} ${a.y} H${a.x1}`} />
                <circle className="bjn-dot" cx={a.x1} cy={a.y} r="4" />
                <circle className="bjn-dot-ring" cx={a.x1} cy={a.y} r="4" style={{ animationDelay: `${i * 0.9 + 2.4}s` }} />
                <circle className="bjn-pulse" cx={a.x0} cy={a.y} r="2.6">
                  <animate attributeName="cx" values={`${a.x0};${a.x1}`} dur="2.4s" begin={`${2.2 + i * 0.9}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.45 0 0.25 1" keyTimes="0;1" />
                  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="2.4s" begin={`${2.2 + i * 0.9}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ))}
          </svg>
        )}
        {geo && <span className="bjn-glow" style={{ left: geo.cx, top: geo.cy, width: geo.r * 1.7, height: geo.r * 2.25 }} aria-hidden />}

        <ul className="bjn-stats">
          {stats.map((s) => (
            <li key={s.label} className="bjn-stat">
              <div className="bjn-stat__row">
                <strong>
                  <span data-count-to={s.value} data-dec={s.decimals}>{s.value.toFixed(s.decimals)}</span>
                  <i>{s.suffix}</i>
                </strong>
                <span className="bjn-pill" data-stat-anchor>{s.label}</span>
              </div>
              <p>{NOTES[s.label]}</p>
            </li>
          ))}
        </ul>

        <ul className="bjn-offers">
          {OFFERS.map((o, i) => (
            <li key={o.icon} className="bjn-offer" style={{ "--d": `${2.6 + i * 2.2}s` } as React.CSSProperties}>
              <span>{o.title[0]}<br />{o.title[1]}</span>
              <i className="bjn-offer__icon"><OfferIcon name={o.icon} /></i>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function OfferIcon({ name }: { name: (typeof OFFERS)[number]["icon"] }) {
  const d = {
    room: <><path d="M4 10.5L12 5l8 5.5" /><path d="M6 10v8h12v-8" /><path d="M10 18v-4h4v4" /></>,
    live: <><rect x="3.5" y="6" width="12" height="12" rx="2.5" /><path d="M15.5 10.5l5-3v9l-5-3" /></>,
    mentor: <><circle cx="9" cy="9" r="3" /><circle cx="16.5" cy="10" r="2.4" /><path d="M3.5 18.5c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5" /><path d="M15 14.2c2.3-.2 4.4 1.2 5.2 4" /></>,
    update: <><path d="M19 12a7 7 0 1 1-2.1-5" /><path d="M19 4.5V8h-3.5" /></>,
  }[name];
  return <svg viewBox="0 0 24 24">{d}</svg>;
}
