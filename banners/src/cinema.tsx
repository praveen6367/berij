import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Layout } from "./brand";

/** Fine animated film grain (overlay blend, very low opacity). */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const seed = Math.floor(frame / 2) % 6;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity, pointerEvents: "none" }}
    >
      <filter id={`grain${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={width} height={height} filter={`url(#grain${seed})`} />
    </svg>
  );
};

/** Soft edge darkening. */
export const Vignette: React.FC<{ color?: string; strength?: number }> = ({ color = "0,0,0", strength = 0.55 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(120% 100% at 60% 45%, rgba(${color},0) 55%, rgba(${color},${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

/** A pool of soft light. */
export const Light: React.FC<{
  x: number;
  y: number;
  r: number;
  color: string;
  opacity?: number;
}> = ({ x, y, r, color, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      opacity,
      pointerEvents: "none",
    }}
  />
);

/**
 * Black-and-white studio cut-out with a green rim light and a slow push-in.
 * box = where the image sits (frame px). Bottom fades out for mobile copy.
 */
export const Portrait: React.FC<{
  src: string;
  box: { left: number; top: number; size: number };
  layout: Layout;
  delay?: number;
  fadeBottom?: boolean;
  rimOpacity?: number;
}> = ({ src, box, layout, delay = 0, fadeBottom, rimOpacity = 0.5 }) => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [delay, delay + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const push = interpolate(frame, [0, 210], [1.0, 1.05]);
  const rise = interpolate(frame, [delay, delay + 60], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const mask = fadeBottom
    ? "linear-gradient(to bottom, #000 0%, #000 62%, transparent 96%)"
    : layout === "desktop"
      ? "linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)"
      : undefined;
  return (
    <div
      style={{
        position: "absolute",
        left: box.left,
        top: box.top,
        width: box.size,
        height: box.size,
        opacity: appear,
        translate: `0px ${rise}px`,
        scale: String(push),
        transformOrigin: "50% 100%",
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    >
      {/* rim light: blurred green copy behind the subject */}
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: "brightness(0) invert(1) sepia(1) saturate(7) hue-rotate(62deg) blur(40px)",
          opacity: rimOpacity,
          translate: "34px -14px",
        }}
      />
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: "grayscale(1) contrast(1.15) brightness(0.92)",
        }}
      />
    </div>
  );
};
