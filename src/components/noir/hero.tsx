"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WaveField } from "./wave-field";
import { HeroVideo } from "./hero-video";
import { DotGrid } from "./dot-grid";
import { LightButton } from "./light-button";
import { useMagnet } from "./use-magnet";

gsap.registerPlugin(ScrollTrigger);

/**
 * Opening frame (pattern: Zain's Studio "Personal Finance Management Hero",
 * Dribbble). Centred promise over a GPU wave terrain; scrolling flies the camera into it.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  useMagnet(root);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const intro = document.documentElement.classList.contains("vc-intro-running") ? 2.6 : 0.15;
      const tl = gsap.timeline({ delay: intro, defaults: { ease: "expo.out" } });
      tl.fromTo("[data-hero-video]", { opacity: 0 }, { opacity: 1, duration: 2.4, ease: "power2.out" }, 0)
        .fromTo("[data-hero-field]", { opacity: 0 }, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0)
        .fromTo("[data-hero-word]", { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.07 }, 0.15)
        .fromTo("[data-hero-sub]", { y: 18, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1 }, 0.55)
        .fromTo("[data-hero-cta] > *", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 0.7)
        .from("[data-hero-corner]", { opacity: 0, scale: 0.4, duration: 0.8, stagger: 0.05 }, 0.6);

      gsap.fromTo("[data-hero-video] video", { scale: 1.04 }, {
        scale: 1.16,
        yPercent: 8,
        ease: "none",
        immediateRender: false,
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo("[data-hero-copy]", { yPercent: 0, opacity: 1 }, {
        yPercent: -22,
        opacity: 0,
        immediateRender: false,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "70% top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="vm-hero vm-hero--wave" aria-labelledby="hero-title">
      <HeroVideo />
      <DotGrid className="vm-hero__dots" />
      <div data-hero-field className="vm-hero__field">
        <WaveField className="vm-hero__canvas" />
      </div>
      <div className="vm-hero__glow" aria-hidden />
      {["tl", "tr", "bl", "br"].map((c) => (
        <span key={c} data-hero-corner className={`vm-cross vm-cross--${c}`} aria-hidden />
      ))}

      <div data-hero-copy className="vm-hero__copy">
        <h1 id="hero-title" className="vm-hero__title">
          <span className="vm-line">
            {["Unlock", "your"].map((w) => (
              <span key={w} className="vm-mask">
                <span data-hero-word>{w}</span>
              </span>
            ))}
          </span>
          <span className="vm-line">
            <span className="vm-mask">
              <span data-hero-word>financial</span>
            </span>
            <span className="vm-mask">
              <em data-hero-word className="vm-serif vm-shine">potential.</em>
            </span>
          </span>
        </h1>
        <p data-hero-sub className="vm-hero__sub">
          Practical stock market training, from your first chart to live trading, with mentors beside you all the way.
        </p>
        <div data-hero-cta className="vm-hero__cta">
          <LightButton href="#programs" size="lg">
            Explore the courses
          </LightButton>
          <a href="#contact" className="vm-btn vm-btn--secondary vm-btn--lg">
            <span>Book a consultation</span>
          </a>
        </div>
      </div>

      <a href="#mission" className="vm-scrollcue" aria-label="Scroll to our mission">
        <span />
      </a>
    </section>
  );
}
