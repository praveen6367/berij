import React from "react";
import { Easing, interpolate, useVideoConfig } from "remotion";

/** Berij design system v1 colours (mirrors src/styles/berij-tokens.css). */
export const C = {
  green50: "#eefbef",
  green100: "#d6f5d9",
  green200: "#aceab3",
  green300: "#77d983",
  green400: "#4bc958",
  green500: "#2fbc3f",
  green600: "#22a033",
  green700: "#1a7f2a",
  green900: "#13501f",
  ink: "#0c1a10",
  forest: "#10261a",
  ink2: "#3a4a3e",
  paper: "#f6f4ef",
  paper2: "#eeebe3",
  mist: "#e9f0e6",
  lime: "#d7f36b",
  coral: "#e5533d",
};

export const FPS = 30;
export const DURATION = 210; // 7 s per banner

export type Layout = "desktop" | "mobile";
export type BannerProps = { layout: Layout };

export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const springy = Easing.bezier(0.34, 1.56, 0.64, 1);

/** 0→1 progress between two frames. */
export const prog = (frame: number, from: number, to: number, easing = easeOut) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** The spark from the Berij logo, centred on (0,0), height = size. */
export const SPARK_PATH =
  "M0 -12C0.6 -5.4 3.2 -0.8 9 0 3.2 0.8 0.6 5.4 0 12 -0.6 5.4 -3.2 0.8 -9 0 -3.2 -0.8 -0.6 -5.4 0 -12Z";

export const Spark: React.FC<{ x: number; y: number; size: number; fill: string; rotate?: number; opacity?: number }> = ({
  x,
  y,
  size,
  fill,
  rotate = 0,
  opacity = 1,
}) => (
  <path
    d={SPARK_PATH}
    fill={fill}
    opacity={opacity}
    transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size / 24})`}
  />
);

/**
 * Where the 1000×1000 artwork sits in the frame.
 * Desktop (1920×1080): right side, leaving the left ~45% calm for live HTML text.
 * Mobile (1080×1920): top part, leaving the bottom ~42% calm for live HTML text.
 */
export const useStage = (layout: Layout) => {
  const { width, height } = useVideoConfig();
  if (layout === "desktop") {
    const size = 1000;
    return { left: width - size - 40, top: (height - size) / 2, size };
  }
  const size = 1000;
  return { left: (width - size) / 2, top: 110, size };
};

export const Stage: React.FC<{ layout: Layout; children: React.ReactNode; style?: React.CSSProperties }> = ({
  layout,
  children,
  style,
}) => {
  const s = useStage(layout);
  return (
    <svg
      viewBox="0 0 1000 1000"
      style={{ position: "absolute", left: s.left, top: s.top, width: s.size, height: s.size, overflow: "visible", ...style }}
    >
      {children}
    </svg>
  );
};

/** Deterministic pseudo-random in [0,1). */
export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
