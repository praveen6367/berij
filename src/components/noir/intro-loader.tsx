"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * Opening sequence.
 *  1. A hairline horizon draws out from the centre while the counter runs;
 *     the Berij spark rises onto the line and the two words lift into place
 *     either side of it.
 *  2. The words drift outward and dissolve, the line retracts into the spark.
 *  3. The spark flies to the header and lands exactly on the wordmark's spark
 *     while the black curtain fades away underneath it; the header then builds
 *     around it (wordmark text, links, buttons) as the hero reveals.
 * Plays on every visit; skipped for reduced motion.
 */
export function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      html.classList.add("vc-intro-done");
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    html.classList.add("vc-intro-running");
    const q = gsap.utils.selector(el);
    const mark = q("[data-mark]")[0] as HTMLElement;
    const counter = q("[data-count]")[0] as HTMLElement;
    const state = { n: 0 };

    // header pieces that build in after the spark lands
    const navSpark = document.querySelector<HTMLElement>(".bj-header [data-logo-spark]");
    const navText = document.querySelectorAll<HTMLElement>(".bj-header .bj-header__logo--ink");
    const navLinks = document.querySelectorAll<HTMLElement>(".bj-header .bj-header__links li");
    const navCta = document.querySelectorAll<HTMLElement>(".bj-header .bj-header__cta > *");

    // where the spark must land: centre of the header spark, relative to the screen centre
    const MARK = 44; // loader spark size in px (see .vm-intro__mark)
    const target = () => {
      const r = navSpark?.getBoundingClientRect();
      if (!r || !r.width) return { x: 0, y: -window.innerHeight * 0.4, s: 0.3 };
      return {
        x: r.left + r.width / 2 - window.innerWidth / 2,
        y: r.top + r.height / 2 - window.innerHeight / 2,
        s: r.width / MARK,
      };
    };
    let t = { x: 0, y: 0, s: 0.3 };

    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => setDone(true) });

    tl.set(navSpark, { opacity: 0 }, 0)
      // 1 — build
      .fromTo(q("[data-line]"), { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "expo.inOut" }, 0)
      .fromTo(q("[data-line-fill]"), { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.2)
      .to(state, {
        n: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: () => {
          counter.textContent = String(Math.round(state.n)).padStart(3, "0");
        },
      }, 0.1)
      .fromTo(mark, { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 1.2, ease: "expo.out" }, 0.35)
      .fromTo(q("[data-halo]"), { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" }, 0.4)
      .fromTo(q("[data-word]"), { y: 0, yPercent: 110 }, { y: 0, yPercent: 0, duration: 1.0, stagger: 0.08 }, 0.55)
      .fromTo(q("[data-meta]"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06 }, 0.6)

      // 2 — dissolve
      .to(q("[data-word-l]"), { x: -36, opacity: 0, filter: "blur(6px)", duration: 0.7, ease: "power2.in" }, 1.85)
      .to(q("[data-word-r]"), { x: 36, opacity: 0, filter: "blur(6px)", duration: 0.7, ease: "power2.in" }, 1.85)
      .to(q("[data-meta]"), { opacity: 0, duration: 0.4, ease: "power1.in" }, 1.85)
      .to(q("[data-line]"), { scaleX: 0, duration: 0.8, ease: "expo.inOut" }, 1.9)
      .to(q("[data-halo]"), { opacity: 0, scale: 0.6, duration: 0.7, ease: "power2.in" }, 2.1)

      // 3 — fly to the header logo while the curtain lifts
      .add(() => {
        t = target();
        html.classList.remove("vc-intro-running");
        html.classList.add("vc-intro-done");
      }, 2.35)
      .to(mark, { x: () => t.x, y: () => t.y, scale: () => t.s, rotate: 180, duration: 1.15, ease: "expo.inOut" }, 2.35)
      .to(q("[data-curtain]"), { opacity: 0, duration: 1.0, ease: "power2.inOut" }, 2.55)
      // hand over: the real header spark appears exactly where the flying one lands
      .set(navSpark, { opacity: 1 }, 3.5)
      .set(mark, { opacity: 0 }, 3.5)
      .fromTo(navText, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }, 3.4)
      .fromTo(navLinks, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "power3.out" }, 3.3)
      .fromTo(navCta, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 3.45);

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="vm-intro" aria-hidden>
      <div data-curtain className="vm-intro__curtain">
        <div className="vm-intro__words">
          <span className="vm-intro__mask vm-intro__mask--l" data-word-l>
            <span data-word>Berij</span>
          </span>
          <span />
          <span className="vm-intro__mask vm-intro__mask--r" data-word-r>
            <span data-word>Financial Services</span>
          </span>
        </div>
        <div data-line className="vm-intro__line">
          <span data-line-fill className="vm-intro__line-fill" />
        </div>
        <span data-halo className="vm-intro__halo" />
        <div className="vm-intro__meta">
          <span data-meta>Stock market education &amp; investment services</span>
          <span data-meta>
            <span data-count>000</span>
          </span>
        </div>
      </div>
      <span data-mark className="vm-intro__mark">
        <svg viewBox="-3 0 24 24" fill="currentColor">
          <path d="M9 0C9.6 6.6 12.2 11.2 18 12 12.2 12.8 9.6 17.4 9 24 8.4 17.4 5.8 12.8 0 12 5.8 11.2 8.4 6.6 9 0Z" />
        </svg>
      </span>
    </div>
  );
}
