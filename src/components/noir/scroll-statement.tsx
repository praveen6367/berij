"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Token = { t: string; accent?: boolean; serif?: boolean };

/** Berij's mission, verbatim. */
const STATEMENT: Token[] = [
  { t: "To" },
  { t: "create" },
  { t: "a" },
  { t: "financially", accent: true },
  { t: "aware", accent: true },
  { t: "and" },
  { t: "fraud-resilient", accent: true },
  { t: "India", accent: true },
  { t: "by" },
  { t: "empowering" },
  { t: "individuals" },
  { t: "with" },
  { t: "practical" },
  { t: "stock" },
  { t: "market" },
  { t: "knowledge," },
  { t: "helping" },
  { t: "them" },
  { t: "become" },
  { t: "confident,", serif: true },
  { t: "independent,", serif: true },
  { t: "and" },
  { t: "informed", serif: true },
  { t: "traders" },
  { t: "and" },
  { t: "investors." },
];

/**
 * Scrubbed word-by-word ink reveal (Osborne "Before energy can be…" + Twain
 * statement). Words start as ghost outlines and fill as the reader scrolls;
 * accent words resolve to Berij green.
 */
export function ScrollStatement() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-static");
      return;
    }
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      gsap.fromTo(
        words,
        { opacity: 0.12, filter: "blur(3px)", y: 6 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          stagger: 0.12,
          ease: "power1.out",
          scrollTrigger: { trigger: "[data-statement]", start: "top 78%", end: "bottom 42%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        "[data-statement-rule]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } },
      );
      gsap.from("[data-statement-meta] > *", {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 75%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="mission" className="vm-statement" aria-label="Our mission">
      <div className="vm-statement__rule">
        <span data-statement-rule />
      </div>
      <div className="vm-statement__grid">
        <div data-statement-meta className="vm-statement__meta">
        </div>
        <p data-statement className="vm-statement__text">
          {STATEMENT.map((w, i) => (
            <span
              key={i}
              data-word
              className={`${w.accent ? "is-accent" : ""} ${w.serif ? "vm-serif" : ""}`}
            >
              {w.t}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
