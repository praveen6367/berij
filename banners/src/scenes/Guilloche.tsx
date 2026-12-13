import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BannerProps, C, Spark, Stage, easeInOut, prog } from "../brand";
import { Grain, Vignette } from "../cinema";

// Guilloché rosettes — the engraved security patterns on banknotes.
const rosette = (a: number, b: number, k: number, steps = 2400) => {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = 500 + a * Math.cos(t) + b * Math.cos(k * t);
    const y = 500 + a * Math.sin(t) - b * Math.sin(k * t);
    d += `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + "Z";
};
const waveRing = (r: number, amp: number, n: number, phase: number, steps = 1400) => {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rr = r + amp * Math.sin(n * t + phase);
    d += `${i ? "L" : "M"}${(500 + rr * Math.cos(t)).toFixed(2)} ${(500 + rr * Math.sin(t)).toFixed(2)}`;
  }
  return d + "Z";
};

const LAYERS = [
  { d: rosette(250, 110, -36), color: C.green500, op: 0.55, w: 1.1, start: 0, dir: 1 },
  { d: rosette(300, 62, 47), color: C.green300, op: 0.35, w: 0.9, start: 14, dir: -1 },
  { d: rosette(170, 70, -23), color: C.lime, op: 0.45, w: 0.9, start: 28, dir: 1 },
];
const RINGS = Array.from({ length: 7 }).map((_, i) => ({
  d: waveRing(392 + i * 7, 9, 72, i * 0.45),
  op: 0.12 + (i % 2) * 0.12,
}));

/**
 * Banner 4 — mission (fraud resilience). An engraved guilloché seal draws itself in
 * hairlines, turning slowly; a single point of light settles at its centre.
 */
export const Guilloche: React.FC<BannerProps> = ({ layout }) => {
  const frame = useCurrentFrame();
  const spin = interpolate(frame, [0, 210], [0, 14]);
  const seal = prog(frame, 120, 165);
  const breathe = 0.5 + 0.5 * Math.sin(frame / 15);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 120% at 70% 40%, #0d1f13 0%, #060d08 60%)", overflow: "hidden" }}>
      <Stage layout={layout}>
        <defs>
          <filter id="gbloom" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="gcore">
            <stop offset="0" stopColor={C.green400} stopOpacity="0.45" />
            <stop offset="1" stopColor={C.green400} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx={500} cy={500} r={520} fill="url(#gcore)" opacity={0.35 + seal * 0.25} />

        {RINGS.map((r, i) => (
          <path
            key={i}
            d={r.d}
            fill="none"
            stroke="#f6f4ef"
            strokeOpacity={r.op}
            strokeWidth={0.9}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - prog(frame, 4 + i * 4, 80 + i * 4, easeInOut)}
            transform={`rotate(${spin * (i % 2 ? -1 : 1)} 500 500)`}
          />
        ))}

        {LAYERS.map((l, i) => (
          <path
            key={i}
            d={l.d}
            fill="none"
            stroke={l.color}
            strokeOpacity={l.op}
            strokeWidth={l.w}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - prog(frame, l.start, l.start + 110, easeInOut)}
            transform={`rotate(${spin * l.dir * 1.6} 500 500)`}
          />
        ))}

        {/* inner hairline frame */}
        <circle cx={500} cy={500} r={96} fill="#07100a" stroke={C.green400} strokeOpacity={0.6 * seal} strokeWidth={1.2} />
        <circle cx={500} cy={500} r={84} fill="none" stroke="#f6f4ef" strokeOpacity={0.18 * seal} strokeWidth={0.8} strokeDasharray="2 6" />
        <g filter="url(#gbloom)">
          <Spark x={500} y={500} size={64 * seal} fill="#f6f4ef" rotate={(1 - seal) * 90} />
        </g>
        <circle cx={500} cy={500} r={140 + breathe * 18} fill={C.green400} opacity={0.06 * seal} />
      </Stage>

      <Vignette strength={0.65} />
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};
