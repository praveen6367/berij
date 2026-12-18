"use client";

import { useEffect, useRef, useState } from "react";
import { partners } from "@/content/berij";
import "@/styles/berij-partners.css";

/**
 * Trusted Partners logo wall placed after Pro Membership:
 * centered Berij-blue eyebrow + heading, followed by staggered white
 * logo tiles in 4 rows ending with "and more...".
 */
export function Partners() {
  const root = useRef<HTMLElement>(null);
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

  return (
    <section
      ref={root}
      id="partners"
      className={`bjpart ${inView ? "is-in" : ""}`}
      aria-labelledby="bjpart-title"
    >
      <div className="bjpart-in">
        <div className="bjpart-head">
          <span className="bjpart-eyebrow">{partners.eyebrow}</span>
          <h2 id="bjpart-title">
            {partners.titleBefore}{" "}
            <span className="bj-em">{partners.titleEm}</span>
          </h2>
        </div>

        <div className="bjpart-rows">
          {partners.rows.map((row, rowIdx) => (
            <div key={rowIdx} className="bjpart-row">
              {row.map((logo, idx) => (
                <div
                  key={logo.name}
                  className="bjpart-tile"
                  style={{ "--i": rowIdx * 5 + idx } as React.CSSProperties}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
                </div>
              ))}
              {rowIdx === partners.rows.length - 1 && (
                <span className="bjpart-more">{partners.more}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
