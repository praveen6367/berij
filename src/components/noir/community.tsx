"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { community } from "@/content/berij";
import { Spark } from "./spark";

gsap.registerPlugin(ScrollTrigger);

const TONES = ["a", "b", "b", "c"] as const;
const GLYPH = ["Mentor", "Alumni", "Certified", "Lifetime"];

/**
 * Mentorship & community — the round-1 sticky card stack. Each card pins;
 * as the next slides over it, the previous one recedes and dims.
 */
export function Community() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.from("[data-steps-head] > *", {
        y: 40,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
      if (reduced) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-step-card]");
      cards.forEach((card, i) => {
        const inner = card.querySelector("[data-step-inner]");
        if (i < cards.length - 1) {
          gsap.to(inner, {
            scale: 0.9,
            filter: "brightness(0.4) blur(1.5px)",
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 18%", scrub: true },
          });
        }
        gsap.from(card.querySelectorAll("[data-step-reveal]"), {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 65%" },
        });
        gsap.fromTo(
          card.querySelector("[data-step-ring]"),
          { rotate: -40 },
          { rotate: 40, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="mentorship" className="vm-steps" aria-labelledby="steps-title">
      <div data-steps-head className="vm-section-head vm-section-head--center">
        <h2 id="steps-title" className="vm-h2">
          You don&apos;t learn
          <br />
          markets <em className="vm-serif">alone.</em>
        </h2>
        <p className="vm-lede">
          One-to-one mentorship with experienced guidance, and a community that stays with you after
          the course ends.
        </p>
      </div>

      <div className="vm-steps__list">
        {community.panels.map((c, i) => (
          <article key={c.key} data-step-card className="vm-step" style={{ ["--i" as string]: i }}>
            <div data-step-inner className={`vm-step__inner vm-step__inner--${TONES[i]}`}>
              <div className="vm-step__copy">
                <span data-step-reveal className="vm-step__num">
                  0{i + 1} / 04
                </span>
                <h3 data-step-reveal>{c.title}</h3>
                <p data-step-reveal>{c.body}</p>
                <span data-step-reveal className="vm-step__note vm-mono">
                  {c.note}
                </span>
              </div>
              <div className="vm-step__visual vm-glyph" data-step-reveal aria-hidden>
                <svg data-step-ring className="vm-glyph__ring" viewBox="-100 -100 200 200">
                  <circle r="92" />
                  <circle r="70" strokeDasharray="2 6" />
                  <path d="M0-92V-80M0 80V92M-92 0H-80M80 0H92" />
                </svg>
                <span className="vm-glyph__word">{GLYPH[i]}</span>
                <Spark className="vm-glyph__spark" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
