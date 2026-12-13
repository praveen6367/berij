"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/content/berij";

gsap.registerPlugin(ScrollTrigger);

const RISK = "Higher risk and lower liquidity. Lock-ins are explained before you commit.";

/**
 * Financial services: six cards, each with a small living illustration on a tile
 * in the hero's green-to-lime light, on the hero's deep forest ground.
 */
export function ServicesGrid() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.from(".bjsv-head > *", { opacity: 0, y: 24, filter: "blur(10px)", stagger: 0.1, duration: 1, ease: "power3.out" })
        .from(".bjsv-card", { opacity: 0, y: 36, stagger: { each: 0.09, grid: "auto", from: "start" }, duration: 1, ease: "power3.out" }, 0.2)
        .from(".bjsv-tile", { clipPath: "inset(0 0 100% 0 round 14px)", stagger: 0.09, duration: 1.1, ease: "power3.inOut" }, 0.25);
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io?.disconnect(); } }, { threshold: 0.2 });
      io.observe(el);
    }, el);
    return () => { io?.disconnect(); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id="services" className="bjsv" aria-labelledby="bjsv-title">
      <span className="bjsv-aurora bjsv-aurora--a" aria-hidden />
      <span className="bjsv-aurora bjsv-aurora--b" aria-hidden />
      <div className="bjsv-head">
        <h2 id="bjsv-title">
          Learn, invest and protect.
          <span>Six services from one team you already know.</span>
        </h2>
        <a className="bj-btn bj-btn--light bj-btn--sm" href="#contact">Book a consultation</a>
      </div>

      <ul className="bjsv-grid">
        {services.map((s, i) => (
          <li key={s.key} className="bjsv-card">
            <div className={`bjsv-tile bjsv-tile--${s.key} bjsv-tone--${i % 3}`} aria-hidden>
              <Art k={s.key} />
            </div>
            <h3>{s.name}</h3>
            <p>{s.body}</p>
            {s.key === "unlisted" && <p className="bjsv-risk">{RISK}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Art({ k }: { k: (typeof services)[number]["key"] }) {
  switch (k) {
    /* the syllabus as a set of cells; the light moves from one subject to the next */
    case "education":
      return (
        <div className="bjsv-cells">
          {["Basics", "Equity", "Derivatives", "Options", "Commodities", "Strategy"].map((t, i) => (
            <span key={t} style={{ "--i": i } as React.CSSProperties}><b>{t}</b></span>
          ))}
        </div>
      );
    /* a live session card whose talking points roll through */
    case "live":
      return (
        <div className="bjsv-live">
          <div className="bjsv-live__top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/courses/colour-sushant.webp" alt="" />
            <div><b>Live market session</b><small>Explaining as it happens</small></div>
            <em><i />Live</em>
          </div>
          <div className="bjsv-live__rows">
            <ul>
              {["Why this entry", "Where the stop-loss sits", "When to book profit", "What changed the plan", "Why this entry", "Where the stop-loss sits"].map((t, i) => (
                <li key={i}><span>{t}</span><small>✓ Explained</small></li>
              ))}
            </ul>
          </div>
        </div>
      );
    /* the plan at the centre; what shapes it comes and goes around it */
    case "advisory":
      return (
        <div className="bjsv-plan">
          <div className="bjsv-plan__core"><PlanIcon /><div><b>Your plan</b><small>Shaped around you</small></div></div>
          {["Goals", "Horizon", "Risk appetite", "Review"].map((t, i) => (
            <span key={t} className={`bjsv-plan__tag bjsv-plan__tag--${i}`}>{t}</span>
          ))}
        </div>
      );
    /* a year of monthly instalments filling in, evenly: steady, not a return */
    case "funds":
      return (
        <div className="bjsv-sip">
          <div className="bjsv-sip__head"><b>Monthly SIP</b><small>Reviewed with discipline</small></div>
          <div className="bjsv-sip__bars">
            {"JFMAMJJASOND".split("").map((m, i) => (
              <span key={i} style={{ "--i": i } as React.CSSProperties}><i /><small>{m}</small></span>
            ))}
          </div>
        </div>
      );
    /* one shield, three covers lighting in turn */
    case "insurance":
      return (
        <div className="bjsv-cover">
          <svg viewBox="0 0 60 70"><path d="M30 4l23 9v18c0 16-10 28-23 35C17 59 7 47 7 31V13z" /></svg>
          {["Life", "Health", "Medical"].map((t, i) => (
            <span key={t} className={`bjsv-cover__tag bjsv-cover__tag--${i}`}>{t}</span>
          ))}
        </div>
      );
    /* a company's path to listing; the marker travels, the lock-in is spelled out */
    case "unlisted":
      return (
        <div className="bjsv-path">
          <div className="bjsv-path__track">
            {["Private", "Pre-IPO", "Listed"].map((t) => <span key={t}><i /><small>{t}</small></span>)}
            <b className="bjsv-path__marker" />
          </div>
          <span className="bjsv-path__note">Lock-in explained first</span>
        </div>
      );
  }
}

function PlanIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
    </svg>
  );
}
