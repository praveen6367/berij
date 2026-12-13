"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mentors } from "@/content/berij";

gsap.registerPlugin(ScrollTrigger);

/** what each founder does, in a line; the first word is highlighted */
const LINES: Record<string, [string, string]> = {
  sushant: ["Teaches", " the theory first, then the practice in the live market."],
  rutuja: ["Runs", " Berij's operations and growth, and the quality of every programme."],
};

const STAR = "M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z";

/** Founders: two portrait squircles on a calm panel, each with a label note, plus a few hand-placed marks. */
export function Founders() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // pointer: each portrait tilts toward the cursor and the person shifts inside it
    const offs: (() => void)[] = [];
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      el.querySelectorAll<HTMLElement>(".bjf-card").forEach((card) => {
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          card.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        };
        const leave = () => { card.style.setProperty("--px", "0"); card.style.setProperty("--py", "0"); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        offs.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
      });
    }
    const off = () => offs.forEach((f) => f());
    if (reduce) { el.classList.add("is-in"); return off; }

    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.from(".bjf-head > *", { opacity: 0, y: 28, filter: "blur(10px)", duration: 1.1, stagger: 0.1 })
        .from(".bjf-pop", {
          opacity: 0, y: 90, scale: 0.86, rotation: (i: number) => (i ? 7 : -7),
          duration: 1.4, stagger: 0.16, ease: "back.out(1.35)",
        }, 0.15)
        .from(".bjf-card img", { yPercent: 22, scale: 0.9, duration: 1.5, stagger: 0.16, ease: "back.out(1.2)" }, 0.3)
        .from(".bjf-note__in", {
          opacity: 0, y: 36, scale: 0.88, rotation: (i: number) => (i ? 4 : -4),
          duration: 1.1, stagger: 0.2, ease: "back.out(1.7)",
        }, 0.7)
        .from(".bjf-star", { opacity: 0, scale: 0, rotation: -150, duration: 1.3, stagger: 0.14, ease: "back.out(2)" }, 0.55)
        .from(".bjf-bubble", { opacity: 0, scale: 0, duration: 0.9, ease: "back.out(2.4)" }, 0.9)
        .add(() => el.classList.add("is-in"), 0.95);

      // scroll: portraits and notes drift at their own speeds, the line draws itself
      const st = { trigger: ".bjf-stage", start: "top bottom", end: "bottom top", scrub: 1.1 };
      gsap.fromTo(".bjf-tile--l", { yPercent: 6 }, { yPercent: -6, ease: "none", scrollTrigger: st });
      gsap.fromTo(".bjf-tile--r", { yPercent: 12 }, { yPercent: -10, ease: "none", scrollTrigger: st });
      gsap.fromTo(".bjf-note--l", { yPercent: 26 }, { yPercent: -26, ease: "none", scrollTrigger: st });
      gsap.fromTo(".bjf-note--r", { yPercent: 34 }, { yPercent: -30, ease: "none", scrollTrigger: st });
      gsap.fromTo(".bjf-star svg", { rotation: -30 }, { rotation: 90, ease: "none", scrollTrigger: st });
      gsap.fromTo(".bjf-loop path", { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: ".bjf-stage", start: "top 80%", end: "center 45%", scrub: 1 },
      });

      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io?.disconnect(); } }, { threshold: 0.25 });
      io.observe(el);
    }, el);
    return () => { io?.disconnect(); ctx.revert(); off(); };
  }, []);

  return (
    <section ref={root} id="mentors" className="bjf" aria-labelledby="bjf-title">
      <div className="bjf-panel">
        <div className="bjf-head">
          <h2 id="bjf-title">
            Taught by the people <span className="bj-em">who built Berij.</span>
          </h2>
          <p>The founders teach, mentor and answer your questions themselves, in the classroom and during live market hours.</p>
        </div>

        <div className="bjf-stage">
          <svg className="bjf-loop" viewBox="0 0 240 200" aria-hidden>
            <path pathLength={1} d="M14 190 C 4 120, 30 34, 74 26 C 120 18, 122 100, 92 128 C 70 148, 56 112, 96 100 C 140 88, 170 140, 226 120" />
          </svg>
          <span className="bjf-bubble" aria-hidden />
          <span className="bjf-star bjf-star--big" aria-hidden><svg viewBox="0 0 100 100"><path d={STAR} /></svg></span>
          <span className="bjf-star bjf-star--small" aria-hidden><svg viewBox="0 0 100 100"><path d={STAR} /></svg></span>

          {mentors.map((m, i) => {
            const side = i ? "r" : "l";
            const [hl, rest] = LINES[m.key] ?? ["", m.role];
            return (
              <div key={m.key} className={`bjf-person bjf-person--${side}`}>
                <div className={`bjf-tile bjf-tile--${side}`}>
                  <div className="bjf-pop">
                    <div className={`bjf-card bjf-card--${m.key}`}>
                      <Image src={m.photo} alt={`${m.name}, ${m.role}`} width={760} height={760} sizes="(max-width: 900px) 90vw, 520px" quality={90} />
                    </div>
                  </div>
                </div>
                <div className={`bjf-note bjf-note--${side}`}>
                  <div className="bjf-note__in">
                  <p className="bjf-note__who"><b>{m.name}.</b> {m.role}</p>
                  <p className="bjf-note__line"><mark>{hl}</mark>{rest}</p>
                  <p className="bjf-note__meta">{m.creds.join(" · ")}</p>
                  {m.links.length > 0 && (
                    <p className="bjf-note__links">
                      {m.links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden>↗</span></a>
                      ))}
                    </p>
                  )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
