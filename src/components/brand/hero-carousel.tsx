"use client";

import { useEffect, useState } from "react";
import { ArrowIcon } from "./brand";
import { HeroDeck } from "./hero-deck";

/**
 * Homepage hero: the message over the page-wide gradient (page-mesh.tsx), then the
 * overlapped card deck (hero-deck.tsx). The header floats over it.
 */
export function Hero() {
  const [ready, setReady] = useState(false); // waits for the intro loader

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

  // the header reads this to pick its ink while it floats over the hero
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.heroTone = "light";
    return () => {
      delete html.dataset.heroTone;
    };
  }, []);

  return (
    <section className={`bj-hero bj-hero--static ${ready ? "is-ready" : ""}`} aria-labelledby="bj-hero-title">
      <div className="bj-hero__panel">
        <div className="bj-slide is-active" data-tone="light">
          <div className="bj-slide__copy">
            <h1 id="bj-hero-title" className="bj-slide__title bj-slide__in" style={{ "--d": "0ms" } as React.CSSProperties}>
              A financially aware, <span className="bj-em">fraud-resilient</span> India.
            </h1>
            <p className="bj-slide__sub bj-slide__in" style={{ "--d": "90ms" } as React.CSSProperties}>
              Learn to read the market for yourself, so you can question promises that sound too good to be true.
            </p>
            <div className="bj-slide__cta bj-slide__in" style={{ "--d": "180ms" } as React.CSSProperties}>
              <a href="#why" className="bj-btn bj-slide__btn">
                Why Berij
                <span className="bj-btn__icon">
                  <ArrowIcon />
                </span>
              </a>
              <a href="#contact" className="bj-btn bj-btn--ghost bj-slide__btn bj-slide__secondary">
                Book a consultation
              </a>
            </div>
          </div>
        </div>
        <HeroDeck />
      </div>

      {/* anchor the course tiles grow from (see programs.tsx) — just under the hero */}
      <span data-hero-cta className="bj-hero__anchor" aria-hidden />
    </section>
  );
}
