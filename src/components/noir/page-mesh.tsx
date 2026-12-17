"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";

/** the hero's "Mission" palette, now behind the whole homepage */
const MESH = ["#f5f4ea", "#e0f3b0", "#f3f7e2", "#c4e98a", "#eaf5cf"];
const MESH_DARK = ["#000000", "#1c3a06", "#020601", "#3c6b0c", "#050d02"];
/** how far the gradient drifts over the full page, as a share of the screen height */
const DRIFT = 0.18;

/**
 * A fixed, slowly moving mesh gradient behind every homepage section.
 * It drifts up a little as the page scrolls, so it reads as a deep, slow layer.
 */
export function PageMesh() {
  const theme = useTheme();
  const layer = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (still) return;
    const el = layer.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `translate3d(0, ${(-p * DRIFT * 100).toFixed(3)}vh, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [still]);

  return (
    <div className="bj-pagebg" aria-hidden>
      <div ref={layer} className="bj-pagebg__layer">
        <MeshGradient
          colors={theme === "dark" ? MESH_DARK : MESH}
          distortion={1}
          swirl={0.6}
          grainMixer={0}
          grainOverlay={0}
          speed={still ? 0 : 0.5}
          maxPixelCount={1600 * 1000}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </div>
  );
}
