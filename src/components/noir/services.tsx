"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "@/content/berij";

gsap.registerPlugin(ScrollTrigger);

const RISK = "Unlisted and pre-IPO shares carry higher risk and lower liquidity. Lock-ins and risks are explained before you commit.";

/**
 * Financial services — a pinned rolling wheel (after Osborne's partners list).
 * The service names turn on a drum; the one at the centre lights up and its
 * detail panel takes over the right-hand side.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.from("[data-svc-head] > *", {
        y: 40,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const names = gsap.utils.toArray<HTMLElement>("[data-svc-name]");
        const panels = gsap.utils.toArray<HTMLElement>("[data-svc-panel]");
        const n = names.length;
        let active = -1;
        const set = (i: number) => {
          if (i === active) return;
          active = i;
          names.forEach((x, k) => x.classList.toggle("is-on", k === i));
          panels.forEach((x, k) => x.classList.toggle("is-on", k === i));
        };
        set(0);
        ScrollTrigger.create({
          trigger: el.querySelector("[data-svc-pin]"),
          start: "top top",
          end: () => `+=${window.innerHeight * n * 0.7}`,
          pin: true,
          scrub: reduced ? false : 0.5,
          onUpdate: (st) => {
            const f = st.progress * (n - 1);
            set(Math.round(f));
            names.forEach((x, k) => {
              const d = k - f;
              gsap.set(x, {
                yPercent: d * 120,
                rotateX: reduced ? 0 : -d * 28,
                opacity: Math.max(0.12, 1 - Math.abs(d) * 0.55),
              });
            });
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="services" className="vm-svc" aria-labelledby="svc-title">
      <div data-svc-pin className="vm-svc__pin">
        <div data-svc-head className="vm-svc__head">
          <h2 id="svc-title" className="vm-h2 vm-h2--sm">
            Learn, invest and protect, <em className="vm-serif">in one place.</em>
          </h2>
        </div>

        <div className="vm-svc__grid">
          <ol className="vm-svc__wheel">
            {services.map((s, i) => (
              <li key={s.key} data-svc-name className={i === 0 ? "is-on" : ""}>
                <span className="vm-mono">0{i + 1}</span>
                <a href={`#svc-${s.key}`}>{s.name}</a>
              </li>
            ))}
          </ol>

          <div className="vm-svc__panels">
            {services.map((s, i) => (
              <article key={s.key} id={`svc-${s.key}`} data-svc-panel className={`vm-svc__panel ${i === 0 ? "is-on" : ""}`}>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
                <p className="vm-svc__for">{s.forWho}</p>
                {s.key === "unlisted" && <p className="vm-svc__risk">{RISK}</p>}
                <a href="#contact" className="vm-btn vm-btn--secondary vm-btn--md">
                  <span>Talk to us about {s.name.toLowerCase()}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
