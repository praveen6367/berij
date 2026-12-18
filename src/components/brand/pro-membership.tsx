"use client";

import { useEffect, useRef, useState } from "react";
import { proMembership } from "@/content/berij";
import { ArrowIcon } from "./brand";
import "@/styles/berij-pro.css";

function PerkIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "support":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a8 8 0 0 0-8 8v4a3 3 0 0 0 3 3h1.5a1 1 0 0 0 1-1v-4.5a1 1 0 0 0-1-1H6v-1.5a6 6 0 1 1 12 0V11h-2.5a1 1 0 0 0-1 1V16a1 1 0 0 0 1 1h.9A3 3 0 0 1 13.5 19H12a1 1 0 1 0 0 2h1.5a5 5 0 0 0 4.9-4.1A3 3 0 0 0 20 14v-4a8 8 0 0 0-8-8Z" />
        </svg>
      );
    case "live":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <rect x="4" y="9" width="4" height="9" rx="1.5" />
          <rect x="10" y="5" width="4" height="13" rx="1.5" />
          <rect x="16" y="7" width="4" height="11" rx="1.5" opacity="0.65" />
        </svg>
      );
    case "mentorship":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3 2 8.2 12 13.4l8.2-4.3V15h1.8V8.2L12 3Z" />
          <path d="M6 12.6V17c0 1.9 2.7 3.5 6 3.5s6-1.6 6-3.5v-4.4l-6 3.1-6-3.1Z" opacity="0.82" />
        </svg>
      );
    case "portfolio":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5 4 6.2v5.4c0 5.1 3.4 9.2 8 10.4 4.6-1.2 8-5.3 8-10.4V6.2l-8-3.7Zm-1.1 12.4-3-3 1.4-1.4 1.6 1.6 3.8-3.8 1.4 1.4-5.2 5.2Z" />
        </svg>
      );
    case "research":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.5 5H21v5.5h-2V8.4l-5.6 5.6-3.6-3.6-5.4 5.4L3 14.4l6.8-6.8 3.6 3.6L17.6 7h-2.1V5Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <circle cx="9.5" cy="8.5" r="3.5" />
          <path d="M3 19.5a6.5 6.5 0 0 1 13 0H3Z" />
          <circle cx="17.5" cy="10" r="2.5" opacity="0.7" />
          <path d="M17.5 14.5c2.2 0 4 1.8 4 4h-3.8a8.2 8.2 0 0 0-1.6-3.7c.4-.2.9-.3 1.4-.3Z" opacity="0.7" />
        </svg>
      );
  }
}

/**
 * Berij Pro Membership showcase card in obsidian & brushed-amethyst,
 * with a pointer-lit hairline border, Pro crest, perk marquee, and CTA.
 */
export function ProMembership() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", `${e.clientX - r.left}px`);
      el.style.setProperty("--py", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const rowA = proMembership.perks;
  const rowB = [...proMembership.perks.slice(2), ...proMembership.perks.slice(0, 2)];

  return (
    <section
      ref={root}
      id="pro"
      className={`bjpro ${inView ? "is-in" : ""}`}
      aria-labelledby="bjpro-title"
    >
      <div className="bjpro-wrap">
        <div className="bjpro-stage">
          <div className="bjpro-fold-ribbon" aria-label="Pro Membership">
            <span className="bjpro-fold-ribbon__band">
              <b>Pro Membership</b>
            </span>
          </div>

          <div ref={card} className="bjpro-card">
            <div className="bjpro-tab">
              <img src="/brand/berij-mark-white.png" alt="" width={19} height={19} />
              <span>{proMembership.badge}</span>
            </div>

            <div className="bjpro-head">
            <h2 id="bjpro-title">
              <strong>{proMembership.titleStrong}</strong> {proMembership.titleRest}
            </h2>
            <p>{proMembership.sub}</p>
            <div className="bjpro-ornament" aria-hidden>
              <svg viewBox="0 0 44 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M2 7c4 0 5-5 9-5 3 0 4 3 4 5s-1 4-3 4-3-1.5-3-3c0-2 2-3 5-3h16c3 0 5 1 5 3 0 1.5-1 3-3 3s-3-2-3-4 1-5 4-5c4 0 5 5 9 5" />
              </svg>
            </div>
          </div>

          <div className="bjpro-rows" aria-label="Berij Pro Membership benefits">
            <div className="bjpro-marquee">
              {[0, 1].map((dup) => (
                <div key={dup} className="bjpro-track" aria-hidden={dup === 1}>
                  {rowA.map((perk) => (
                    <span key={`${dup}-${perk.key}`} className="bjpro-pill">
                      <span className="bjpro-ic" aria-hidden>
                        <PerkIcon kind={perk.key} />
                      </span>
                      <span className="bjpro-pill-txt">
                        <b>{perk.label}</b>
                        <span>{perk.meta}</span>
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div className="bjpro-marquee bjpro-marquee--rev">
              {[0, 1].map((dup) => (
                <div key={dup} className="bjpro-track" aria-hidden={dup === 1}>
                  {rowB.map((perk) => (
                    <span key={`${dup}-${perk.key}`} className="bjpro-pill">
                      <span className="bjpro-ic" aria-hidden>
                        <PerkIcon kind={perk.key} />
                      </span>
                      <span className="bjpro-pill-txt">
                        <b>{perk.label}</b>
                        <span>{perk.meta}</span>
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

            <div className="bjpro-cta-wrap">
              <a className="bjpro-cta" href={proMembership.href}>
                {proMembership.cta} <ArrowIcon />
              </a>
              <span className="bjpro-note">{proMembership.note}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
