import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BannerProps, C, easeInOut, easeOut, prog } from "../brand";
import { Grain, Light, Portrait, Vignette } from "../cinema";

/**
 * Banner 2 — courses. Editorial studio portrait (Sushant Dhere), black & white,
 * green rim light, hairline lens rings drawing around him, a slow light sweep.
 */
export const Studio: React.FC<BannerProps> = ({ layout }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const desk = layout === "desktop";
  const box = desk ? { left: W - 1120, top: H - 1060, size: 1100 } : { left: -10, top: 70, size: 1100 };
  const cx = box.left + box.size * 0.52;
  const cy = box.top + box.size * (desk ? 0.34 : 0.33);
  const ring = prog(frame, 10, 90, easeInOut);
  const sweep = interpolate(frame, [30, 120], [-0.4, 1.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOut });
  const drift = interpolate(frame, [0, 210], [0, 8]);

  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #0b1a10 0%, #060d08 70%)", overflow: "hidden" }}>
      <Light x={cx} y={cy} r={desk ? 620 : 640} color="rgba(47,188,63,0.30)" opacity={prog(frame, 0, 50, easeOut)} />
      <Light x={cx + 220} y={cy - 260} r={420} color="rgba(215,243,107,0.10)" />

      {/* hairline lens rings + ticks */}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {[360, 470].map((r, i) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#f6f4ef"
            strokeOpacity={i ? 0.08 : 0.14}
            strokeWidth={1.2}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - ring}
            transform={`rotate(${-90 + drift * (i ? -1 : 1)} ${cx} ${cy})`}
          />
        ))}
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i / 60) * Math.PI * 2 + drift / 40;
          const long = i % 5 === 0;
          const r0 = 470 + 10;
          const r1 = r0 + (long ? 18 : 8);
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * r0}
              y1={cy + Math.sin(a) * r0}
              x2={cx + Math.cos(a) * r1}
              y2={cy + Math.sin(a) * r1}
              stroke={long ? C.green400 : "#f6f4ef"}
              strokeOpacity={(long ? 0.5 : 0.14) * prog(frame, 30 + i * 0.6, 60 + i * 0.6)}
              strokeWidth={1.2}
            />
          );
        })}
      </svg>

      <Portrait src="cut-sushant.webp" box={box} layout={layout} delay={6} fadeBottom={!desk} rimOpacity={0.2} />

      {/* soft diagonal light sweep */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(105deg, transparent ${sweep * 100 - 18}%, rgba(246,244,239,0.07) ${sweep * 100}%, transparent ${sweep * 100 + 18}%)`,
          mixBlendMode: "screen",
        }}
      />
      {/* ground the figure */}
      <AbsoluteFill style={{ background: desk ? "linear-gradient(to top, rgba(6,13,8,0.85), transparent 22%)" : "none" }} />
      <Vignette strength={0.55} />
      <Grain opacity={0.09} />
    </AbsoluteFill>
  );
};
