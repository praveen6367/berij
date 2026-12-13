"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Spark } from "./spark";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { k: "Courses", v: "Online & offline batches" },
  { k: "Mentors", v: "Founders who teach" },
  { k: "Certificate", v: "On course completion" },
  { k: "Membership", v: "Lifetime learning access" },
];

/**
 * "At a glance" as a single straight marquee under the hero, in dark platinum:
 * a gunmetal band with brushed texture, silver hairlines and a slow specular
 * glint; each highlight is set as a numbered chrome word with a mono caption,
 * separated by the glowing green Berij spark.
 *
 * Reveal (once, on entry): the band rises out of a blur while a light sweep
 * crosses the metal, then the items fade up one after another. The marquee
 * then runs continuously, easing slightly faster while the page scrolls.
 * Reduced motion: a static band.
 */
export function Highlights() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const track = el.querySelector<HTMLElement>("[data-mq-track]")!;
      const loop = gsap.to(track, { xPercent: -50, duration: 46, ease: "none", repeat: -1 });

      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      tl.fromTo("[data-mq-band]", { y: 40, opacity: 0, filter: "blur(14px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.4, ease: "expo.out" })
        .fromTo("[data-mq-sweep]", { xPercent: -100 }, { xPercent: 100, duration: 1.8, ease: "power2.inOut" }, 0.2)
        .fromTo("[data-mq-item]", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: "expo.out" }, 0.35);

      // a touch faster while scrolling, easing back to the resting pace
      ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const boost = Math.min(3, 1 + Math.abs(self.getVelocity()) / 1200);
          gsap.to(loop, { timeScale: boost, duration: 0.3, overwrite: true, onComplete: () => void gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power2.out" }) });
        },
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const set = (copy: number) =>
    HIGHLIGHTS.map((h, i) => (
      <li key={`${copy}-${h.k}`} data-mq-item className="vm-mq__item" aria-hidden={copy > 0 || undefined}>
        <span className="vm-mq__num">0{i + 1}</span>
        <strong>{h.k}</strong>
        <em>{h.v}</em>
        <Spark className="vm-mq__spark" />
      </li>
    ));

  return (
    <section ref={root} className="vm-mq" aria-label="At a glance">
      <div data-mq-band className="vm-mq__band">
        <span data-mq-sweep className="vm-mq__sweep" aria-hidden />
        <span className="vm-mq__glint" aria-hidden />
        <ul data-mq-track className="vm-mq__track">
          {[0, 1, 2, 3].map((c) => set(c))}
        </ul>
      </div>
    </section>
  );
}
