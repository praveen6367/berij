"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SESSION = [
  { t: "09:00", l: "Pre-open" },
  { t: "09:15", l: "Market open" },
  { t: "15:30", l: "Market close" },
];

/**
 * Live trading streaming. A single giant sentence travels sideways while the
 * section is pinned (Osborne's scroll-driven sentence); underneath, the NSE
 * equity session fills from pre-open to close on the same scroll.
 */
export function Live() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        if (reduced) return;
        const track = el.querySelector<HTMLElement>("[data-live-track]");
        if (!track) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth * 0.6);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: "[data-live-pin]",
            start: "top top",
            end: () => `+=${dist() * 1.1}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => -dist() }, 0)
          .fromTo("[data-live-fill]", { scaleX: 0 }, { scaleX: 1 }, 0)
          .fromTo("[data-live-stop]", { opacity: 0.25 }, { opacity: 1, stagger: 0.3 }, 0.05);
        // emphasised words light up as they cross the centre of the screen
        gsap.utils.toArray<HTMLElement>("[data-live-em]").forEach((w) => {
          gsap.fromTo(
            w,
            { color: "rgba(242, 244, 246,0.18)" },
            {
              color: "#7292eb",
              ease: "none",
              scrollTrigger: {
                trigger: w,
                containerAnimation: tl,
                start: "left 75%",
                end: "left 40%",
                scrub: true,
              },
            },
          );
        });
      });
      gsap.from("[data-live-foot] > *", {
        y: 24,
        opacity: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-live-foot]", start: "top 90%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="live" className="vm-live" aria-labelledby="live-title">
      <div data-live-pin className="vm-live__pin">
        <div className="vm-live__top">
          <span className="vm-live__badge">
            <i aria-hidden /> Live trading streaming
          </span>
        </div>

        <h2 id="live-title" className="vm-live__title">
          <span data-live-track className="vm-live__track">
            Watch the market <span data-live-em>open,</span> <span data-live-em>move</span> and{" "}
            <span data-live-em>close</span> — live, with the reasoning <em className="vm-serif">explained.</em>
          </span>
        </h2>

        <div className="vm-live__session" aria-label="NSE equity session timings, IST">
          <div className="vm-live__rail">
            <span data-live-fill />
          </div>
          {SESSION.map((s, i) => (
            <div key={s.t} data-live-stop className={`vm-live__stop vm-live__stop--${i}`}>
              <span className="vm-mono">{s.t}</span>
              <span>{s.l}</span>
            </div>
          ))}
        </div>

        <div data-live-foot className="vm-live__foot">
          <p>
            Markets don&apos;t wait for a textbook. Through live trading streams you observe the
            market in real time and learn how decisions are made — and when not to make one.
          </p>
          <a href="#contact" className="vm-link">
            Ask about live sessions <span aria-hidden>→</span>
          </a>
          <span className="vm-mono vm-live__src">NSE equity session timings, IST</span>
        </div>
      </div>
    </section>
  );
}
