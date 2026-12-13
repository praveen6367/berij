"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { IconKey } from "@/content/site";
import { Icon } from "./icons";

gsap.registerPlugin(ScrollTrigger);

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Steps on a wavy path that draws itself as you scroll; each node lights up as
 * the line reaches it, and its card lifts in.
 */
export function PathSteps({ items }: { items: { title: string; body: string; meta?: string; icon?: IconKey }[] }) {
  const root = useRef<HTMLDivElement>(null);
  const n = items.length;
  const xs = items.map((_, i) => ((i + 0.5) / n) * 1000);
  let d = "M0 60";
  xs.forEach((x, i) => {
    const px = i ? xs[i - 1] : 0;
    const up = i % 2 ? 110 : 10;
    d += ` C${px + (x - px) * 0.5} ${up} ${px + (x - px) * 0.5} ${up} ${x} 60`;
  });
  d += ` C${xs[n - 1] + (1000 - xs[n - 1]) * 0.5} ${n % 2 ? 110 : 10} ${1000} 60 1000 60`;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced()) { el.style.setProperty("--p", "1"); el.querySelectorAll(".bp-path__step").forEach((s) => s.classList.add("is-on")); return; }
    const steps = Array.from(el.querySelectorAll<HTMLElement>(".bp-path__step"));
    const st = ScrollTrigger.create({
      trigger: el, start: "top 78%", end: "bottom 55%", scrub: 0.6,
      onUpdate: (self) => {
        el.style.setProperty("--p", String(self.progress));
        steps.forEach((s, i) => s.classList.toggle("is-on", self.progress >= (i + 0.5) / n - 0.06));
      },
    });
    return () => st.kill();
  }, [n]);

  return (
    <div ref={root} className="bp-path" style={{ "--n": n } as React.CSSProperties}>
      <svg className="bp-path__line" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden>
        <path d={d} className="bp-path__base" />
        <path d={d} className="bp-path__ink" pathLength={1} />
      </svg>
      <ol className="bp-path__steps">
        {items.map((s, i) => (
          <li key={s.title} className="bp-path__step">
            <span className="bp-path__node">{s.icon ? <Icon k={s.icon} /> : String(i + 1).padStart(2, "0")}</span>
            <div className="bp-path__card">
              {s.meta && <span className="bp-path__meta">{s.meta}</span>}
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two rows of large words sliding in opposite directions. */
export function Ticker({ rows }: { rows: string[][] }) {
  return (
    <div className="bp-ticker" aria-hidden>
      {rows.map((items, r) => (
        <div key={r} className={`bp-ticker__row${r % 2 ? " is-rev" : ""}`}>
          {[0, 1].map((copy) => (
            <div key={copy} className="bp-ticker__set">
              {items.map((t, i) => (
                <span key={t + copy} className={i % 2 ? "is-out" : ""}>
                  {t}
                  <svg viewBox="0 0 24 24"><path d="M12 2c.7 5.4 2.6 7.3 8 8-5.4.7-7.3 2.6-8 8-.7-5.4-2.6-7.3-8-8 5.4-.7 7.3-2.6 8-8Z" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** A big slanted photo or video with parallax and floating chips, beside copy. */
export function MediaSplit({
  media, chips = [], children, flip = false,
}: {
  media: { type: "image" | "video"; src: string; alt?: string };
  chips?: { icon: IconKey; text: string }[];
  children: React.ReactNode;
  flip?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".bp-media__in", { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".bp-media__frame", { clipPath: "inset(18% 12% 18% 12% round 28px)", duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={root} className={`bp-msplit${flip ? " is-flip" : ""}`}>
      <div className="bp-media">
        <div className="bp-media__frame">
          <div className="bp-media__in">
            {media.type === "video"
              ? <video src={media.src} autoPlay muted loop playsInline preload="metadata" />
              : <Image src={media.src} alt={media.alt ?? ""} fill sizes="(max-width: 1000px) 100vw, 620px" />}
          </div>
        </div>
        {chips.map((c, i) => (
          <div key={c.text} className={`ba-glass ba-chip bp-media__chip bp-media__chip--${i}`} data-reveal>
            <span className="ba-chip__ic"><Icon k={c.icon} /></span>
            <span>{c.text}</span>
          </div>
        ))}
      </div>
      <div className="bp-msplit__copy">{children}</div>
    </div>
  );
}

/** A statement whose words light up one by one as it scrolls through the screen. */
export function ScrollWords({ text, by }: { text: string; by?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const words = el.querySelectorAll(".bp-sw__w");
    if (reduced()) { words.forEach((w) => w.classList.add("is-on")); return; }
    const st = ScrollTrigger.create({
      trigger: el, start: "top 80%", end: "bottom 45%", scrub: true,
      onUpdate: (self) => words.forEach((w, i) => w.classList.toggle("is-on", i / words.length < self.progress)),
    });
    return () => st.kill();
  }, []);
  return (
    <div ref={root} className="bp-sw">
      <p className="bp-mission">
        {text.split(" ").map((w, i) => <span key={i}><span className="bp-sw__w">{w}</span>{" "}</span>)}
      </p>
      {by && <p className="bp-mission-by">{by}</p>}
    </div>
  );
}

/** A thin green bar under the header showing how far through an article you are. */
export function ReadProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div className="bp-progress" style={{ scale: `${p} 1` }} aria-hidden />;
}

/** The months of a course as cells that fill in, theory first then practice, as you scroll. */
export function MonthTrack({ theory, practical }: { theory: number; practical: number }) {
  const root = useRef<HTMLDivElement>(null);
  const total = theory + practical;
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cells = Array.from(el.querySelectorAll<HTMLElement>(".bp-month"));
    if (reduced()) { cells.forEach((c) => c.classList.add("is-on")); el.style.setProperty("--p", "1"); return; }
    const st = ScrollTrigger.create({
      trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.5,
      onUpdate: (self) => {
        el.style.setProperty("--p", String(self.progress));
        cells.forEach((c, i) => c.classList.toggle("is-on", self.progress >= i / total));
      },
    });
    return () => st.kill();
  }, [total]);
  return (
    <div ref={root} className="bp-months" style={{ "--t": total } as React.CSSProperties}>
      <div className="bp-months__phases">
        <span style={{ flex: theory }}>Theory</span>
        <span style={{ flex: practical }}>Live-market practice</span>
      </div>
      <div className="bp-months__row">
        {Array.from({ length: total }, (_, i) => (
          <div key={i} className={`bp-month ${i < theory ? "is-theory" : "is-practice"}`}>
            <b>{String(i + 1).padStart(2, "0")}</b>
            <span>Month</span>
          </div>
        ))}
        <i className="bp-months__runner" />
      </div>
    </div>
  );
}
