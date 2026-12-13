"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

/**
 * Berij motion system — tokens shared by every section.
 * See docs/motion/MOTION_STORYBOARD.md §A.
 */
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip, MotionPathPlugin, useGSAP);

export const DUR = { xs: 0.2, s: 0.45, m: 0.8, l: 1.1 } as const;
export const EASE = { out: "expo.out", inOut: "power2.inOut", scrub: "none", ui: "power3.out" } as const;
export const STAGGER = { lines: 0.08, words: 0.03, chars: 0.02 } as const;
export const SCRUB = 0.6;

/** gsap.matchMedia conditions used by every section. */
export const MQ = {
  desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, SplitText, Flip, MotionPathPlugin, useGSAP };
