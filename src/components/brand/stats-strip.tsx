"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/berij";
import "@/styles/berij-stats-strip.css";

/** one figure that counts up once the strip is on screen */
function Figure({ value, decimals, suffix, run, delay }: { value: number; decimals: number; suffix: string; run: boolean; delay: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setV(value));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    let start = 0;
    const t = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const p = Math.min(1, (now - start) / 1600);
        setV(value * (1 - Math.pow(1 - p, 4)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [run, value, delay]);
  return (
    <b>
      {v.toFixed(decimals)}
      <span>{suffix}</span>
    </b>
  );
}

/** Berij in numbers: a quiet row of four figures under the market marquee */
export function StatsStrip() {
  const root = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRun(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className={`bjst ${run ? "is-in" : ""}`} aria-labelledby="bjst-title">
      <h2 id="bjst-title" className="bjst-title">Berij in numbers</h2>
      <dl className="bjst-row">
        {stats.map((s, i) => (
          <div key={s.label} className="bjst-item" style={{ "--i": i } as React.CSSProperties}>
            <dt>{s.label}</dt>
            <dd>
              <Figure value={s.value} decimals={s.decimals} suffix={s.suffix} run={run} delay={i * 120} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
