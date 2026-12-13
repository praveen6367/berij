import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BannerProps, C, easeInOut, prog } from "../brand";
import { Grain, Light, Portrait } from "../cinema";

const { fontFamily: inter } = loadInter("normal", { weights: ["500"], subsets: ["latin"] });

/**
 * Banner 3 — mentorship. Warm paper studio: the two mentors in black & white in front of a
 * hairline 12-month dial (3 theory + 9 practical ticks) that draws itself in.
 */
export const Duo: React.FC<BannerProps> = ({ layout }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const desk = layout === "desktop";
  const box = desk ? { left: W - 1130, top: H - 1040, size: 1080 } : { left: 0, top: 150, size: 1080 };
  const dialX = desk ? W - 590 : W / 2;
  const dialY = desk ? H * 0.42 : 600;
  const dialR = desk ? 400 : 430;
  const draw = prog(frame, 0, 100, easeInOut);
  const cap = prog(frame, 120, 150);
  const drift = interpolate(frame, [0, 210], [10, -10]);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #f7f5f0 0%, #ece8de 100%)", overflow: "hidden" }}>
      <Light x={desk ? W - 560 : W / 2} y={desk ? H * 0.42 : 620} r={desk ? 700 : 650} color="rgba(119,217,131,0.30)" />

      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, translate: `${drift}px 0px` }}>
        {/* 12-month dial: 3 theory ticks (lime) + 9 practical (green) */}
        <circle cx={dialX} cy={dialY} r={dialR} fill="none" stroke={C.ink} strokeOpacity={0.16} strokeWidth={1.4}
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} transform={`rotate(-90 ${dialX} ${dialY})`} />
        <circle cx={dialX} cy={dialY} r={dialR - 46} fill="none" stroke={C.ink} strokeOpacity={0.07} strokeWidth={1}
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} transform={`rotate(90 ${dialX} ${dialY})`} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const on = prog(frame, 40 + i * 6, 60 + i * 6);
          const r0 = dialR + 14;
          return (
            <g key={i} opacity={on}>
              <line x1={dialX + Math.cos(a) * r0} y1={dialY + Math.sin(a) * r0} x2={dialX + Math.cos(a) * (r0 + 26)} y2={dialY + Math.sin(a) * (r0 + 26)}
                stroke={i < 3 ? C.green700 : C.ink} strokeOpacity={i < 3 ? 0.9 : 0.35} strokeWidth={i < 3 ? 3 : 1.6} strokeLinecap="round" />
              <circle cx={dialX + Math.cos(a) * dialR} cy={dialY + Math.sin(a) * dialR} r={i < 3 ? 5 : 3} fill={i < 3 ? C.green500 : C.ink} fillOpacity={i < 3 ? 1 : 0.3} />
            </g>
          );
        })}
      </svg>

      <Portrait src="cut-duo.webp" box={box} layout={layout} delay={10} fadeBottom={!desk} rimOpacity={0.16} />

      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <text
          x={desk ? 120 : W / 2}
          y={desk ? H - 64 : 70}
          textAnchor={desk ? "start" : "middle"}
          fontFamily={inter}
          fontSize={18}
          letterSpacing={5}
          fill={C.ink}
          opacity={0.45 * cap}
          style={{ display: desk ? "none" : undefined }}
        >
          3 + 9 MONTHS · ONE-TO-ONE
        </text>
      </svg>

      {!desk && (
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, transparent 55%, #ece8de 72%)" }} />
      )}
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
