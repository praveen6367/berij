"use client";

import { useEffect, useRef } from "react";

/**
 * Full-bleed background video for the hero, kept faint and tinted green so the
 * wave terrain stays the focus. Muted, inline, looping (the file is encoded with a crossfaded
 * tail, so the loop has no seam). Paused when off
 * screen; reduced-motion users get the still poster only.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.removeAttribute("autoplay");
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div data-hero-video className="vm-hero__video" aria-hidden>
      <video ref={ref} autoPlay muted loop playsInline preload="auto" poster="/media/hero-bg.jpg">
        <source src="/media/hero-bg.webm" type="video/webm" />
        <source src="/media/hero-bg.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
