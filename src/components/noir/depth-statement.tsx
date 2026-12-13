"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
 * Six cards, each something Berij actually offers, drawn from its own material:
 * the founders' portraits, the course photos (credited in programs.tsx) and one
 * live-chart clip (Mixkit free licence, #9607).
 */
type Card = {
  side: "l" | "r";
  y: number; // vh from centre at rest
  media: { src: string; video?: boolean; pos?: string };
  kicker: string;
  title: string;
  line: string;
  live?: boolean;
};

const CARDS: Card[] = [
  {
    side: "l", y: -9, media: { src: "/media/courses/colour-sushant.webp", pos: "50% 22%" },
    kicker: "Founder & Director", title: "Sushant Dhere", line: "Teaches the theory first, then practice in the live market.",
  },
  {
    side: "r", y: -3, media: { src: "/media/depth/screen.mp4", video: true },
    kicker: "09:15 – 15:30 IST", title: "Live market sessions", line: "Watch real sessions, with the reasoning explained as they happen.", live: true,
  },
  {
    side: "l", y: -3, media: { src: "/media/courses/stock/online-v2.webp", pos: "62% 40%" },
    kicker: "Every trade", title: "Risk explained first", line: "Where you exit if you are wrong is decided before you enter.",
  },
  {
    side: "r", y: -9, media: { src: "/media/courses/stock/offline-v2.webp", pos: "30% 50%" },
    kicker: "Classroom · Kolhapur", title: "Learn face to face", line: "1 month of theory, then 3 months of practice with your mentors.",
  },
  {
    side: "l", y: -8, media: { src: "/media/courses/colour-rutuja.webp", pos: "50% 22%" },
    kicker: "Co-founder & CEO", title: "Rutuja Desai", line: "Leads the live online batch, so you can learn from any city.",
  },
  {
    side: "r", y: -3, media: { src: "/media/courses/stock/mentorship-v2.webp", pos: "34% 55%" },
    kicker: "One-to-one", title: "A year with a mentor", line: "3 months of theory and 9 months of practice around your goals.",
  },
];

/*
 * Objects from a trader's desk that drift through the scene between the cards.
 * Each one is a thing Berij actually teaches; none shows a price or a result.
 */
type Obj = { kind: "coin" | "stop" | "clock" | "ask" | "note"; x: number; y: number; t: number; m?: boolean };
const OBJECTS: Obj[] = [
  { kind: "coin", x: -20, y: -29, t: 0.04, m: true },
  { kind: "stop", x: 22, y: 24, t: 0.15, m: true },
  { kind: "clock", x: 20, y: -29, t: 0.38, m: true },
  { kind: "ask", x: -21, y: 25, t: 0.54 },
  { kind: "note", x: 22, y: 25, t: 0.7, m: true },
];

const WORDS = ["Knowledge", "protects", "your", "wealth."];

/**
 * Pinned statement. One card at a time comes out from behind the headline, settles
 * beside it and drifts past; small elements fly through the depth in between.
 */
export function DepthStatement() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const vids = Array.from(el.querySelectorAll<HTMLVideoElement>("video"));
    const bg = el.querySelector<HTMLVideoElement>(".bjd-bg video");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-static");
      vids.forEach((v) => v.pause());
      if (bg) bg.removeAttribute("autoplay");
      return;
    }
    const io = new IntersectionObserver(([e]) => vids.forEach((v) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause())));
    io.observe(el);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "+=340%", scrub: 1.4, pin: "[data-depth-pin]" },
      });
      tl.fromTo("[data-depth-word]", { opacity: 0.1, filter: "blur(10px)", yPercent: 12 }, {
        opacity: 1, filter: "blur(0px)", yPercent: 0, stagger: 0.04, duration: 0.12, ease: "power2.out",
      }, 0)
        .fromTo("[data-depth-sub]", { opacity: 0, y: 14, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.08, ease: "power2.out" }, 0.12);

      // cards: out from behind the headline to their side, settle, then drift past
      const cards = gsap.utils.toArray<HTMLElement>("[data-depth-card]");
      const span = 0.86 / cards.length;
      cards.forEach((c, i) => {
        const t0 = 0.06 + i * span;
        const img = c.querySelector(".bjd-card__media > img, .bjd-card__media > video, .bjd-card__media > svg");
        const shine = c.querySelector(".bjd-card__shine");
        gsap.set(c, { xPercent: -50, yPercent: -50 });
        const fromCentre = c.classList.contains("bjd-card--l") ? 1 : -1;
        const wide = () => window.innerWidth > 900;
        const dx = () => (wide() ? fromCentre * window.innerWidth * 0.3 : 0);
        tl.fromTo(c, { x: dx, z: -1400, opacity: 0, filter: "blur(12px)" }, { x: 0, z: 0, opacity: 1, filter: "blur(0px)", duration: span * 0.9, ease: "power2.out" }, t0)
          .fromTo(img, { scale: 1.22 }, { scale: 1, duration: span * 1.6, ease: "power1.out" }, t0)
          .fromTo(shine, { xPercent: -140 }, { xPercent: 140, duration: span * 0.6, ease: "power1.inOut" }, t0 + span * 0.55)
          .to(c, { z: () => (wide() ? 60 : 20), duration: span * 0.5 }, t0 + span * 0.9)
          .to(c, { z: () => (wide() ? 520 : 140), y: () => (wide() ? 0 : -40), opacity: 0, filter: "blur(10px)", duration: span * 0.7, ease: "power1.in" }, t0 + span * 1.4);
      });

      // objects: a slow straight pass from far behind to just past the viewer, turning a touch as they come
      gsap.utils.toArray<HTMLElement>("[data-depth-el]").forEach((e, i) => {
        const t0 = OBJECTS[i].t;
        const turn = i % 2 ? -1 : 1;
        gsap.set(e, { xPercent: -50, yPercent: -50 });
        tl.fromTo(e, { z: -1800, rotationY: 18 * turn, opacity: 0, filter: "blur(8px)" }, { z: -160, rotationY: 4 * turn, opacity: 1, filter: "blur(0px)", duration: 0.13, ease: "power1.out" }, t0)
          .to(e, { z: 140, rotationY: -2 * turn, duration: 0.09 }, t0 + 0.13)
          .to(e, { z: 720, rotationY: -10 * turn, opacity: 0, filter: "blur(8px)", duration: 0.1, ease: "power1.in" }, t0 + 0.22);
      });
      tl.to("[data-depth-copy]", { opacity: 0, y: -20, filter: "blur(8px)", duration: 0.06 }, 0.94)
        .to("[data-depth-cue]", { opacity: 0, y: 10, duration: 0.05, ease: "power1.in" }, 0.03);
    }, el);
    return () => { io.disconnect(); ctx.revert(); };
  }, []);

  return (
    <section ref={root} className="vm-depth bjd" aria-labelledby="depth-title">
      <div data-depth-pin className="vm-depth__pin">
        <div className="bjd-bg" aria-hidden>
          <video autoPlay muted loop playsInline preload="auto" poster="/media/depth/coins.jpg">
            <source src="/media/depth/coins.webm" type="video/webm" />
            <source src="/media/depth/coins.mp4" type="video/mp4" />
          </video>
          <span className="bjd-frost" />
        </div>
        <div className="bjd-space" aria-hidden>
          {OBJECTS.map((o, i) => (
            <div
              key={i}
              data-depth-el
              className={`bjd-obj bjd-obj--${o.kind}${o.m ? "" : " bjd-obj--wide"}`}
              style={{ left: `${50 + o.x}%`, top: `${50 + o.y}%` }}
            >
              <DeskObject kind={o.kind} />
            </div>
          ))}
          {CARDS.map((c) => (
            <article
              key={c.title}
              data-depth-card
              className={`bjd-card bjd-card--${c.side}`}
              style={{ "--y": `${c.y}vh` } as React.CSSProperties}
            >
              <div className="bjd-card__media">
                {c.media.video ? (
                  <video src={c.media.src} muted loop playsInline preload="metadata" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.media.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: c.media.pos }} />
                )}
              </div>
              <div className="bjd-card__shade" />
              <div className="bjd-card__body">
                <span className="bjd-card__kicker">{c.live && <i />}{c.kicker}</span>
                <h3>{c.title}</h3>
                <p>{c.line}</p>
              </div>
              <span className="bjd-card__shine" />
            </article>
          ))}
        </div>

        <div data-depth-cue className="bjd-cue" aria-hidden>
          <span className="bjd-cue__track"><i /></span>
          Scroll
        </div>

        <div data-depth-copy className="bjd-copy">
          <h2 id="depth-title" className="bjd-title">
            {WORDS.map((w, i) => (
              <span key={w} data-depth-word className={i >= 2 ? "bj-em" : undefined}>
                {w}{i < WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <p data-depth-sub className="bjd-sub">
            Tips get forwarded and returns get promised. Understanding is what protects you, and that is what we teach.
          </p>
        </div>
      </div>
    </section>
  );
}

/* tags share the site button's shape: rounded on one end, slanted on the other */
function DeskObject({ kind }: { kind: Obj["kind"] }) {
  switch (kind) {
    case "stop":
      return <span className="bjd-tag"><TagIcon d="M5 12.5l4.2 4L19 7" />Stop-loss set before entry</span>;
    case "clock":
      return <span className="bjd-tag"><TagIcon d="M12 7.5V12l3 2M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0z" />Market opens 09:15 IST</span>;
    case "ask":
      return <span className="bjd-tag"><b className="bjd-tag__q">Q</b>Where does the stop-loss go?</span>;
    case "note":
      return (
        <span className="bjd-tag">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/courses/colour-sushant.webp" alt="" />
          Plan the exit before the entry.
        </span>
      );
    case "coin":
      return <span className="bjd-coin__face">₹</span>;
  }
}

function TagIcon({ d }: { d: string }) {
  return <svg className="bjd-tag__icon" viewBox="0 0 24 24" aria-hidden><path d={d} /></svg>;
}
