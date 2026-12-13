"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Spark } from "./spark";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    key: "Learn",
    title: "Learn the market properly.",
    body: "Online and offline courses that run basic to advanced — a theory phase on how markets actually work, then a longer practical phase.",
    href: "#programs",
    cta: "See the courses",
  },
  {
    key: "Observe",
    title: "Watch it happen, live.",
    body: "Live trading streams put you in front of the real market — the open, the moves and the close — with the reasoning explained as it happens.",
    href: "#live",
    cta: "About live sessions",
  },
  {
    key: "Be mentored",
    title: "Never learn alone.",
    body: "One-to-one guidance from experienced mentors, an alumni and professional community, and lifetime learning access where applicable.",
    href: "#mentorship",
    cta: "Mentorship & community",
  },
  {
    key: "Invest",
    title: "Invest with people you trust.",
    body: "Advisory and portfolio management, mutual funds, insurance, and unlisted shares and pre-IPO opportunities — alongside the classroom.",
    href: "#services",
    cta: "Financial services",
  },
];

/**
 * "How Berij works" — pinned split (after Osborne's inputs / core / outputs
 * section). Tabs with progress bars along the top, a slowly turning
 * instrument on the left, and one pillar at a time on the right.
 */
export function Pillars() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-pillar]");
        const bars = gsap.utils.toArray<HTMLElement>("[data-pillar-bar]");
        const tabs = gsap.utils.toArray<HTMLElement>("[data-pillar-tab]");
        const nums = gsap.utils.toArray<HTMLElement>("[data-pillar-num]");
        let active = -1;
        const set = (i: number) => {
          if (i === active) return;
          active = i;
          items.forEach((it, k) => it.classList.toggle("is-on", k === i));
          tabs.forEach((it, k) => it.classList.toggle("is-on", k === i));
          nums.forEach((it, k) => it.classList.toggle("is-on", k === i));
          el.style.setProperty("--pillar", String(i));
        };
        set(0);
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: reduced ? false : 0.4,
          onUpdate: (st) => {
            const p = st.progress * PILLARS.length;
            set(Math.min(PILLARS.length - 1, Math.floor(p)));
            bars.forEach((b, k) => gsap.set(b, { scaleX: gsap.utils.clamp(0, 1, p - k) }));
            if (!reduced) gsap.set("[data-pillar-dial]", { rotate: st.progress * 270 });
          },
        });
      });
      gsap.from("[data-pillar-head] > *", {
        y: 40,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="how" className="vm-pil" aria-labelledby="pil-title">
      <div className="vm-pil__sticky">
        <div data-pillar-head className="vm-pil__head">
          <h2 id="pil-title" className="vm-h2 vm-h2--sm">
            One roof, four steps <em className="vm-serif">to confidence.</em>
          </h2>
        </div>

        <ol className="vm-pil__tabs" aria-hidden>
          {PILLARS.map((p, i) => (
            <li key={p.key} data-pillar-tab className={i === 0 ? "is-on" : ""}>
              <span className="vm-pil__bar">
                <i data-pillar-bar />
              </span>
              <span className="vm-mono">0{i + 1}</span> {p.key}
            </li>
          ))}
        </ol>

        <div className="vm-pil__grid">
          <div className="vm-pil__visual" aria-hidden>
            <span className="vm-cross vm-cross--tl" />
            <span className="vm-cross vm-cross--tr" />
            <span className="vm-cross vm-cross--bl" />
            <span className="vm-cross vm-cross--br" />
            <svg data-pillar-dial className="vm-pil__dial" viewBox="-200 -200 400 400">
              <circle r="186" className="ring ring--a" />
              <circle r="150" className="ring ring--b" />
              <circle r="112" className="ring ring--c" />
              {Array.from({ length: 72 }, (_, i) => {
                const a = (i / 72) * Math.PI * 2;
                const r1 = i % 6 === 0 ? 168 : 176;
                return (
                  <line
                    key={i}
                    x1={(Math.cos(a) * r1).toFixed(2)}
                    y1={(Math.sin(a) * r1).toFixed(2)}
                    x2={(Math.cos(a) * 186).toFixed(2)}
                    y2={(Math.sin(a) * 186).toFixed(2)}
                    className={i % 6 === 0 ? "tick tick--major" : "tick"}
                  />
                );
              })}
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} r="5" cx={(Math.cos((i * Math.PI) / 2 - Math.PI / 2) * 150).toFixed(2)} cy={(Math.sin((i * Math.PI) / 2 - Math.PI / 2) * 150).toFixed(2)} className="node" />
              ))}
            </svg>
            <div className="vm-pil__nums">
              {PILLARS.map((p, i) => (
                <span key={p.key} data-pillar-num className={i === 0 ? "is-on" : ""}>
                  0{i + 1}
                </span>
              ))}
            </div>
            <Spark className="vm-pil__spark" />
          </div>

          <div className="vm-pil__items">
            {PILLARS.map((p, i) => (
              <article key={p.key} data-pillar className={`vm-pil__item ${i === 0 ? "is-on" : ""}`}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <a href={p.href} className="vm-link">
                  {p.cta} <span aria-hidden>→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
