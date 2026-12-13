"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive dot grid for the hero frame. A quiet lattice of mint dots
 * (vignetted toward the edges); around the cursor the dots brighten, swell and
 * drift outward in a soft halo, then ease back when the pointer leaves.
 * Only animates while something is changing; otherwise it sits as a static frame.
 */
export function DotGrid({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const GAP = 22;
    const RADIUS = 190; // halo radius in px
    let w = 0, h = 0, dpr = 1, raf = 0, running = false;
    let dots: { x: number; y: number; base: number }[] = [];
    const p = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: 0, ton: 0 };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (w % GAP) / 2, oy = (h % GAP) / 2;
      for (let y = oy; y <= h; y += GAP)
        for (let x = ox; x <= w; x += GAP) {
          // vignette: strongest a little above centre, fading to the frame edges
          const dx = (x - w / 2) / (w * 0.7), dy = (y - h * 0.45) / (h * 0.6);
          const v = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
          dots.push({ x, y, base: 0.05 + 0.2 * v });
        }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R2 = RADIUS * RADIUS;
      for (const d of dots) {
        let x = d.x, y = d.y, a = d.base, s = 1, hot = 0;
        if (p.on > 0.001) {
          const dx = d.x - p.x, dy = d.y - p.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < R2) {
            const dist = Math.sqrt(dist2) || 1;
            const k = (1 - dist / RADIUS) ** 2 * p.on; // 0..1, eased falloff
            const push = k * 10;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
            a = a + (1 - a) * Math.min(1, k * 1.4);
            s = 1 + k * 2.2;
            hot = k;
          }
        }
        // near the cursor dots shift from pale mint to brand green
        const g = Math.round(150 + 41 * hot), rr = Math.round(60 - 13 * hot), bb = Math.round(80 - 18 * hot);
        ctx.fillStyle = `rgba(${rr},${g},${bb},${a.toFixed(3)})`;
        const r = 0.9 * s;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    };

    const tick = () => {
      p.x += (p.tx - p.x) * 0.18;
      p.y += (p.ty - p.y) * 0.18;
      p.on += (p.ton - p.on) * 0.08;
      draw();
      const settling = Math.abs(p.ton - p.on) > 0.002 || Math.abs(p.tx - p.x) > 0.3 || Math.abs(p.ty - p.y) > 0.3;
      if (settling) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (inside && p.on < 0.01) {
        p.x = x; // appear where the pointer is, don't fly in from afar
        p.y = y;
      }
      p.tx = x;
      p.ty = y;
      p.ton = inside ? 1 : 0;
      kick();
    };
    const onLeave = () => {
      p.ton = 0;
      kick();
    };

    build();
    draw();
    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(canvas);
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
