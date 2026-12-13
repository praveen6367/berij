"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { programs } from "@/content/berij";

gsap.registerPlugin(ScrollTrigger);

const ORDER = ["offline", "online", "mentorship"] as const;

/**
 * Courses as brochure-style pages: a high-key black-and-white photograph whose
 * right edge is a big circle, two flowing colour crescents (a light see-through one
 * over the photo's edge and a stronger one outside it), and dark type on white below.
 *
 * Photos are people-free Unsplash images (Unsplash licence): an empty classroom
 * (Vida Huang), a trading desk (Jakub Żerdzicki), a white knight over fallen pieces
 * (Sasun Bughdaryan). The dark chess photo is shown inverted so every card stays light.
 */
const CARD: Record<(typeof ORDER)[number], { photo: string; size: [number, number]; focus: string; invert: boolean; place: string; heading: [string, string]; line: string; inner: [string, string]; outer: [string, string, string] }> = {
  offline: {
    photo: "/media/courses/stock/offline-v2.webp",
    size: [1600, 1067],
    focus: "22% 50%",
    invert: false,
    place: "Classroom · Kolhapur",
    heading: ["Stock market,", "basic to advanced"],
    line: "In the classroom with your mentors: theory first, then practice in the live market, face to face.",
    inner: ["#f7f06e", "#d4ef5c"],
    outer: ["#9be04f", "#3cc04a", "#14843f"],
  },
  online: {
    photo: "/media/courses/stock/online-v2.webp",
    size: [1600, 1067],
    focus: "30% 50%",
    invert: false,
    place: "Live online · anywhere",
    heading: ["Stock market,", "basic to advanced"],
    line: "The same curriculum and the same mentors, live online, so you can learn from any city.",
    inner: ["#c4f6e8", "#8ee6d0"],
    outer: ["#4fd3b0", "#22a98a", "#13705f"],
  },
  mentorship: {
    photo: "/media/courses/stock/mentorship-v2.webp",
    size: [1600, 1404],
    focus: "30% 55%",
    invert: true,
    place: "Online or offline · 1-on-1",
    heading: ["One-to-one", "mentorship"],
    line: "A full year with a personal mentor, with practice built around your goals and your risk.",
    inner: ["#ffe470", "#ffcf4a"],
    outer: ["#c3e45e", "#5fcb4c", "#1f9a45"],
  },
};

/** slant of the card sides, matching the header buttons' feel (gentler, the cards are tall) */
const SLOPE = Math.tan((7 * Math.PI) / 180);
/** the gap along each diagonal seam between neighbouring cards, px */
const SEAM = 18;

/** a rounded quadrilateral: top edge full width, left/right sides leaning "/" by dl/dr at the top/bottom */
export function roundedPath(w: number, h: number, dl: number, dr: number, r: number) {
  const pts: Array<[number, number]> = [[dl, 0], [w, 0], [w - dr, h], [0, h]];
  const n = pts.length;
  let out = "";
  for (let i = 0; i < n; i++) {
    const [px, py] = pts[(i + n - 1) % n], [cx, cy] = pts[i], [nx, ny] = pts[(i + 1) % n];
    const l1 = Math.hypot(px - cx, py - cy), l2 = Math.hypot(nx - cx, ny - cy);
    if (!l1 || !l2) return "";
    const ax = cx + ((px - cx) * r) / l1, ay = cy + ((py - cy) * r) / l1;
    const bx = cx + ((nx - cx) * r) / l2, by = cy + ((ny - cy) * r) / l2;
    out += `${i ? "L" : "M"}${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)} `;
  }
  return out + "Z";
}

/** final geometry, in cqw of the art box */
const PHOTO_R = 104;
const INNER_R = 104;
const ARC_R = 104;

export function Programs() {
  const root = useRef<HTMLElement>(null);

  // card silhouettes: the header buttons' shape — rounded corners, one or two slanted sides.
  // In a row the first slants on its right, the middle on both, the last on its left, so
  // neighbours meet along parallel diagonal seams.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const grid = el.querySelector<HTMLElement>(".bjc-grid")!;
    const apply = () => {
      const row = window.innerWidth > 1000;
      const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-prog-card]"));
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      const mid = (cards.length - 1) / 2;
      cards.forEach((card, i) => {
        const page = card.querySelector<HTMLElement>(".bjc__card")!;
        const w = page.offsetWidth, h = page.offsetHeight;
        if (!w || !h) return;
        const left = row && i > 0;
        const right = !row || i < cards.length - 1;
        const d = h * SLOPE;
        page.style.clipPath = `path("${roundedPath(w, h, left ? d : 0, right ? d : 0, 22)}")`;
        card.style.setProperty("--cut", `${d.toFixed(1)}px`);
        card.toggleAttribute("data-sl", left);
        card.toggleAttribute("data-sr", right);
        // pull neighbours together so each diagonal seam is a slim, even gap
        const step = row ? Math.max(0, d + gap - SEAM) : 0;
        card.style.setProperty("--shift", `${((mid - i) * step).toFixed(1)}px`);
        // the heading lines up with the row's outer edges (the first card is pulled in by mid * step)
        if (i === 0) el.style.setProperty("--row-inset", `${(mid * step).toFixed(1)}px`);
      });
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(grid);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-prog-card]"));

    // pointer tilt + parallax on each page
    const offs: Array<() => void> = [];
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      cards.forEach((card) => {
        const page = card.querySelector<HTMLElement>(".bjc__card")!;
        const move = (e: PointerEvent) => {
          const r = page.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          page.style.setProperty("--mx", (px - 0.5).toFixed(3));
          page.style.setProperty("--my", (py - 0.5).toFixed(3));
          page.style.setProperty("--px", `${(px * 100).toFixed(1)}%`);
          page.style.setProperty("--py", `${(py * 100).toFixed(1)}%`);
        };
        const leave = () => { page.style.setProperty("--mx", "0"); page.style.setProperty("--my", "0"); };
        page.addEventListener("pointermove", move);
        page.addEventListener("pointerleave", leave);
        offs.push(() => { page.removeEventListener("pointermove", move); page.removeEventListener("pointerleave", leave); });
      });
    }
    if (reduce) return () => offs.forEach((f) => f());

    const ctx = gsap.context(() => {
      const head = gsap.utils.toArray<HTMLElement>("[data-prog-head] > *");
      gsap.fromTo(head, { y: 30, opacity: 0, filter: "blur(10px)" }, {
        y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.1, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 65%" },
      });

      const grid = el.querySelector<HTMLElement>(".bjc-grid")!;
      const t = gsap.timeline({ scrollTrigger: { trigger: grid, start: "top 78%", once: true } });

      // the pages arrive as a neat stack in the middle, then deal out across the table
      const g = grid.getBoundingClientRect();
      const mid = g.left + g.width / 2;
      const wide = window.innerWidth > 1000;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const dx = wide ? mid - (r.left + r.width / 2) : 0;
        const rot = wide ? (i - 1) * -5 : i % 2 ? 3 : -3;
        t.fromTo(card, { x: dx, y: 140, rotation: rot * 1.6, opacity: 0 }, { y: wide ? 40 : 0, opacity: 1, duration: 0.8, ease: "power3.out" }, i * 0.08);
        t.to(card, { x: 0, y: 0, rotation: 0, duration: 1.3, ease: "expo.inOut" }, wide ? 0.75 + i * 0.05 : 0.5 + i * 0.12);
      });

      cards.forEach((card, i) => {
        // the sharp art and its blurred copy at the bottom move together
        const art = card.querySelectorAll<HTMLElement>(".bjc__art");
        const img = card.querySelectorAll<HTMLElement>(".bjc__photo img");
        const at = (wide ? 1.35 : 0.9) + i * 0.12;
        // the photograph opens from the left edge, then the colour crescent sweeps out of it
        t.fromTo(art, { "--pr": 0 }, { "--pr": PHOTO_R, duration: 1.5, ease: "expo.inOut" }, at)
          .fromTo(img, { scale: 1.25, xPercent: -6 }, { scale: 1, xPercent: 0, duration: 2.2, ease: "power3.out" }, at)
          .fromTo(art, { "--ir": 0 }, { "--ir": INNER_R, duration: 1.5, ease: "expo.out" }, at + 0.45)
          .fromTo(art, { "--ar": 0, "--spin": -180 }, { "--ar": ARC_R, "--spin": 0, duration: 1.9, ease: "expo.out" }, at + 0.65)
          .fromTo(card.querySelectorAll(".bjc__top > *"), { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "expo.out" }, at + 0.2)
          .fromTo(card.querySelectorAll(".bjc__body h3 span, .bjc__body p, .bjc__term, .bjc__pair > *"), { y: 18, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, stagger: 0.07, ease: "expo.out", clearProps: "filter" }, at + 0.8);
        // the fee counts up to its real value
        const fee = card.querySelector<HTMLElement>(".bjc__fee");
        const target = fee ? Number((fee.dataset.fee ?? "").replace(/[^0-9]/g, "")) : 0;
        if (fee && target) {
          const n = { v: 0 };
          const show = () => { fee.textContent = `₹${Math.round(n.v).toLocaleString("en-IN")}`; };
          t.fromTo(n, { v: 0 }, { v: target, duration: 1.6, ease: "power3.out", immediateRender: false, onUpdate: show, onStart: show }, at + 1);
        }
      });
    }, el);
    return () => {
      offs.forEach((f) => f());
      ctx.revert();
      el.querySelectorAll<HTMLElement>(".bjc__fee").forEach((f) => { if (f.dataset.fee) f.textContent = f.dataset.fee; });
    };
  }, []);

  const list = ORDER.map((k) => ({ key: k, p: programs.find((x) => x.key === k)!, c: CARD[k] }));

  return (
    <section ref={root} id="programs" className="vm-prog" aria-labelledby="prog-title">
      <div data-prog-head className="vm-section-head vm-prog__head">
        <h2 id="prog-title" className="vm-h2">
          Choose how you <span className="bj-em">learn the market.</span>
        </h2>
        <p className="vm-lede">
          Three ways to learn: in the Kolhapur classroom, live online, or a year of one-to-one
          mentorship. Every route starts with the theory, then moves to practice in the live market.
        </p>
      </div>

      <div className="bjc-grid">
          {list.map(({ key, p, c }) => (
            <article
              key={key}
              data-prog-card
              className={`bjc${c.invert ? " bjc--invert" : ""}`}
              style={{ "--i1": c.inner[0], "--i2": c.inner[1], "--o1": c.outer[0], "--o2": c.outer[1], "--o3": c.outer[2] } as React.CSSProperties}
            >
              <a
                href={p.enrol}
                target="_blank"
                rel="noopener noreferrer"
                className="bjc__card"
                aria-label={`Enrol: ${p.title}, ${c.place}, ${p.theory + p.practical} months, ${p.fee}`}
              >
                <div className="bjc__top">
                  <span className="bjc__mark" aria-hidden />
                  <span className="bjc__place">{c.place}</span>
                </div>

                <Art photo={c.photo} size={c.size} focus={c.focus} />

                {/* the bottom: a heavily blurred copy of the same art, faded in, then a tint and grain */}
                <span className="bjc__haze" aria-hidden>
                  <Art photo={c.photo} size={c.size} focus={c.focus} />
                </span>
                <span className="bjc__blur" aria-hidden />

                <div className="bjc__body">
                  <h3>
                    <span>{c.heading[0]}</span> <span>{c.heading[1]}</span>
                  </h3>
                  <p>{c.line}</p>
                  <span className="bjc__term">
                    {p.theory} {p.theory === 1 ? "month" : "months"} theory · {p.practical} months practical
                  </span>
                  <div className="bjc__meta">
                    {/* the header's interlocking slanted tabs: price, then Enrol */}
                    <span className="bjc__pair">
                      <span className="bj-btn bj-btn--sm bj-btn--light bjc__price">
                        <b className="bjc__fee" data-fee={p.fee}>{p.fee}</b>
                      </span>
                      <span className="bj-btn bj-btn--sm bjc__enrol">
                        Enrol
                        <span className="bj-btn__icon">
                          <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </span>
                    </span>
                  </div>
                </div>
                <span className="bjc__sheen" aria-hidden />
              </a>
            </article>
          ))}
      </div>

      <p className="vm-prog__note">
        Not sure which route fits? <a href="#contact" className="vm-link">Talk to us <span aria-hidden>→</span></a>
      </p>
    </section>
  );
}

function Art({ photo, size, focus }: { photo: string; size: [number, number]; focus: string }) {
  return (
    <div className="bjc__art" aria-hidden style={{ "--ar": ARC_R, "--ir": INNER_R, "--pr": PHOTO_R } as React.CSSProperties}>
      <span className="bjc__photo">
        <Image src={photo} alt="" width={size[0]} height={size[1]} sizes="(max-width: 1000px) 92vw, 30vw" style={{ objectPosition: focus }} />
      </span>
      <span className="bjc__arc bjc__arc--outer" />
      <span className="bjc__arc bjc__arc--inner" />
    </div>
  );
}
