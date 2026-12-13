import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BannerProps, C, Spark, easeInOut, prog, rand } from "../brand";
import { Grain, Light, Vignette } from "../cinema";

/**
 * Banner 1 — "Learn". A field of market ridgelines (data-art, hairline) flows slowly;
 * one luminous trend line draws across it and a point of light settles on the high.
 */
export const Ridge: React.FC<BannerProps> = ({ layout }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const desk = layout === "desktop";
  const N = desk ? 34 : 30;
  const top = desk ? H * 0.22 : H * 0.12;
  const gap = desk ? (H * 0.66) / N : (H * 0.42) / N;
  const peakX = desk ? W * 0.74 : W * 0.6;
  const spread = desk ? W * 0.22 : W * 0.38;
  const t = frame * 0.018;
  const step = desk ? 12 : 10;

  const ridge = (k: number) => {
    let d = "";
    for (let x = -20; x <= W + 20; x += step) {
      const g = Math.exp(-(((x - peakX) / spread) ** 2));
      const n =
        0.55 * (0.5 + 0.5 * Math.sin(x * 0.011 + k * 0.9 + t)) +
        0.3 * (0.5 + 0.5 * Math.sin(x * 0.027 - k * 1.7 + t * 1.6 + rand(k) * 6)) +
        0.15 * (0.5 + 0.5 * Math.sin(x * 0.061 + k * 2.3 - t * 2.1));
      const h = 4 + g * Math.pow(n, 1.7) * (desk ? 150 : 120) * (0.45 + (k / N) * 0.75);
      const y = top + k * gap - h;
      d += `${d ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d;
  };

  // trend line: smooth rise across the frame, ending at the high
  const T0 = desk ? { x: W * 0.06, y: H * 0.8 } : { x: W * 0.04, y: H * 0.56 };
  const T1 = desk ? { x: W * 0.9, y: H * 0.2 } : { x: W * 0.9, y: H * 0.13 };
  const trendPts: { x: number; y: number }[] = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const x = T0.x + (T1.x - T0.x) * u;
    const wave = Math.sin(u * 9.5 + 0.6) * 26 * (1 - u * 0.6) + Math.sin(u * 23) * 9;
    const y = T0.y + (T1.y - T0.y) * Math.pow(u, 1.35) + wave * (desk ? 1 : 0.8);
    trendPts.push({ x, y });
  }
  const trend = trendPts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const draw = prog(frame, 36, 140, easeInOut);
  const tipI = Math.min(60, Math.round(draw * 60));
  const tip = trendPts[tipI];
  const land = prog(frame, 136, 176);
  const breathe = 0.5 + 0.5 * Math.sin(frame / 14);
  const camY = interpolate(frame, [0, 210], [18, -10]);

  return (
    <AbsoluteFill style={{ background: "#070f09", overflow: "hidden" }}>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, translate: `0px ${camY}px` }}>
        <defs>
          <linearGradient id="rfade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity={desk ? 0.15 : 0.6} />
            <stop offset={desk ? 0.5 : 0.3} stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.85" />
          </linearGradient>
          <mask id="rmask">
            <rect width={W} height={H} fill="url(#rfade)" />
          </mask>
          <linearGradient id="trendStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={C.green500} stopOpacity="0" />
            <stop offset="0.35" stopColor={C.green400} stopOpacity="0.8" />
            <stop offset="1" stopColor={C.lime} stopOpacity="1" />
          </linearGradient>
          <filter id="bloom" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g mask="url(#rmask)">
          {Array.from({ length: N }).map((_, k) => {
            const a = prog(frame, k * 1.4, 26 + k * 1.4);
            const depth = k / (N - 1);
            const d = ridge(k);
            return (
              <g key={k} opacity={a} transform={`translate(0 ${(1 - a) * 16})`}>
                <path d={`${d} L${W + 20} ${H + 40} L-20 ${H + 40} Z`} fill="#070f09" fillOpacity={k === 0 ? 0 : 0.94} />
                <path d={d} fill="none" stroke={C.green300} strokeOpacity={0.07 + depth * 0.34} strokeWidth={1.25} />
              </g>
            );
          })}
        </g>

        {/* luminous trend */}
        <path
          d={trend}
          fill="none"
          stroke="url(#trendStroke)"
          strokeWidth={2.4}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - draw}
          filter="url(#bloom)"
        />
        {draw > 0.01 && draw < 0.999 && <circle cx={tip.x} cy={tip.y} r={4} fill="#fff" filter="url(#bloom)" />}

        {/* the high: a point of light with an anamorphic streak */}
        <g opacity={land}>
          <ellipse cx={T1.x} cy={T1.y} rx={140 + breathe * 30} ry={1.2} fill={C.lime} opacity={0.35} filter="url(#bloom)" />
          <circle cx={T1.x} cy={T1.y} r={60 + breathe * 14} fill={C.green400} opacity={0.12} />
          <Spark x={T1.x} y={T1.y} size={34 + land * 10} fill="#f6f4ef" rotate={(1 - land) * -45} />
        </g>
      </svg>

      {/* light pools sit above the ridges (screen) so there is no hard horizon */}
      <AbsoluteFill style={{ mixBlendMode: "screen" }}>
        <Light x={desk ? W * 0.74 : W * 0.6} y={desk ? H * 0.42 : H * 0.28} r={desk ? 950 : 820} color="rgba(47,188,63,0.20)" />
        <Light x={desk ? W * 0.92 : W * 0.9} y={desk ? H * 0.12 : H * 0.08} r={520} color="rgba(215,243,107,0.07)" />
      </AbsoluteFill>
      <Vignette strength={0.6} />
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};
