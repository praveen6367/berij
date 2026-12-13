"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { brand, nav } from "@/content/berij";
import { DUR, EASE, gsap, useGSAP } from "./motion";

/**
 * Magnetic CTA (desktop pointer only): the button leans ≤ 6px toward the
 * cursor and settles back on leave. Inventory N3.
 */
export function Magnetic({ children }: { children: ReactNode }) {
  const el = useRef<HTMLSpanElement>(null);
  useGSAP((_, contextSafe) => {
    const node = el.current;
    if (!node || !contextSafe || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const x = gsap.quickTo(node, "x", { duration: DUR.s, ease: EASE.ui });
    const y = gsap.quickTo(node, "y", { duration: DUR.s, ease: EASE.ui });
    const move = contextSafe((e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      x(((e.clientX - r.left) / r.width - 0.5) * 12);
      y(((e.clientY - r.top) / r.height - 0.5) * 12);
    });
    const leave = contextSafe(() => { x(0); y(0); });
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => { node.removeEventListener("pointermove", move); node.removeEventListener("pointerleave", leave); };
  }, { scope: el });
  return <span ref={el} className="mag">{children}</span>;
}

/** Marco's section badge: small pill, label + square dot. */
export function Badge({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <span className={`badge badge--${tone}`}>
      {children}
      <i aria-hidden />
    </span>
  );
}

export function ArrowIco() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
      <path d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Berij wordmark: lowercase sans with a square "market dot". */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wm ${className}`}>
      berij<i aria-hidden />
    </span>
  );
}

/**
 * Marco's capsule nav: white pill, logo left, links centre, dark CTA right.
 * Tucks away on scroll-down, returns on scroll-up.
 */
export function Nav() {
  const bar = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
  });
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 300); last = y; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
      <div className="nav__pill">
        <a href="#top" className="nav__brand" aria-label={`${brand.name} home`}><Wordmark /></a>
        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <Magnetic><a href="#contact" className="btn btn--dark nav__cta">Book a consultation</a></Magnetic>
        <button className="nav__toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((v) => !v)}><i /><i /></button>
        <span ref={bar} className="nav__progress" aria-hidden />
      </div>
    </header>
  );
}
