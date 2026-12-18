"use client";

import { createContext, useContext, useId } from "react";

/**
 * Glossy isometric illustrations in the Berij greens: small clay-like objects standing on
 * a podium. Drawn in code (no photos, no downloaded assets) so they recolour for dark mode
 * and animate. Every scene shares the same primitives so the pages read as one family.
 */

type P = [number, number];
type Tone = "green" | "lime" | "white" | "ink";
const Ctx = createContext("iso");
const useG = () => useContext(Ctx);
const pts = (a: P[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];

const FACES: Record<Tone, [string, string, string, string, string, string]> = {
  //         top from, top to,  left from, left to,  right from, right to
  green: ["#93c1f3", "#587bda", "#496fd5", "#224aba", "#16399e", "#0b2069"],
  lime: ["#e3faff", "#8fe5fe", "#74defb", "#54c6e9", "#46b4d5", "#208db0"],
  white: ["#ffffff", "#eff4f7", "#f2f5f8", "#dfe5eb", "#d0d6de", "#b3bac5"],
  ink: ["#2e3e77", "#151d45", "#161e40", "#0d122b", "#0b0f24", "#040512"],
};

function Defs() {
  const g = useG();
  return (
    <defs>
      {(Object.keys(FACES) as Tone[]).map((t) => {
        const f = FACES[t];
        return (
          <g key={t}>
            <linearGradient id={`${g}-${t}-t`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={f[0]} /><stop offset="1" stopColor={f[1]} /></linearGradient>
            <linearGradient id={`${g}-${t}-l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={f[2]} /><stop offset="1" stopColor={f[3]} /></linearGradient>
            <linearGradient id={`${g}-${t}-r`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={f[4]} /><stop offset="1" stopColor={f[5]} /></linearGradient>
            <linearGradient id={`${g}-${t}-s`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={f[2]} /><stop offset="0.55" stopColor={f[3]} /><stop offset="1" stopColor={f[5]} /></linearGradient>
            <radialGradient id={`${g}-${t}-o`} cx="0.34" cy="0.3" r="0.75"><stop offset="0" stopColor={f[0]} /><stop offset="0.45" stopColor={f[2]} /><stop offset="1" stopColor={f[5]} /></radialGradient>
          </g>
        );
      })}
      <radialGradient id={`${g}-shadow`}><stop offset="0" stopColor="#000" stopOpacity="0.45" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${g}-glow`}><stop offset="0" stopColor="#57b4eb" stopOpacity="0.55" /><stop offset="1" stopColor="#57b4eb" stopOpacity="0" /></radialGradient>
    </defs>
  );
}

const fill = (g: string, t: Tone, f: "t" | "l" | "r" | "s" | "o") => `url(#${g}-${t}-${f})`;

/** An isometric box: (x, y) is the centre of its top face, s the half-width, h the height. */
function Box({ x, y, s, h, tone = "green", children }: { x: number; y: number; s: number; h: number; tone?: Tone; children?: React.ReactNode }) {
  const g = useG();
  const T: P = [x, y - s / 2], R: P = [x + s, y], F: P = [x, y + s / 2], L: P = [x - s, y];
  return (
    <g>
      <polygon points={pts([L, F, add(F, [0, h]), add(L, [0, h])])} fill={fill(g, tone, "l")} />
      <polygon points={pts([F, R, add(R, [0, h]), add(F, [0, h])])} fill={fill(g, tone, "r")} />
      <polygon points={pts([T, R, F, L])} fill={fill(g, tone, "t")} />
      <path d={`M${L[0]} ${L[1]} L${T[0]} ${T[1]} L${R[0]} ${R[1]}`} className="iso-hl" />
      <path d={`M${F[0]} ${F[1]} v${h}`} className="iso-edge" />
      {children}
    </g>
  );
}

/** A flat panel standing on the ground, running along the iso axis u = (1, -0.5). */
function Panel({ o, w, h, tone = "white", depth = 6, children }: { o: P; w: number; h: number; tone?: Tone; depth?: number; children?: (map: (a: number, b: number) => P) => React.ReactNode }) {
  const g = useG();
  const u: P = [w, -w / 2], v: P = [0, -h], d: P = [-depth, -depth / 2];
  const map = (a: number, b: number): P => add(add(o, u, a), v, b);
  const A = o, B = add(o, u), C = add(B, v), D = add(o, v);
  return (
    <g>
      <polygon points={pts([A, D, add(D, d), add(A, d)])} fill={fill(g, tone, "l")} />
      <polygon points={pts([D, C, add(C, d), add(D, d)])} fill={fill(g, tone, "t")} />
      <polygon points={pts([A, B, C, D])} fill={fill(g, tone, "r")} />
      <polygon points={pts([map(0.04, 0.06), map(0.96, 0.06), map(0.96, 0.94), map(0.04, 0.94)])} fill={fill(g, tone, "t")} />
      {children?.(map)}
    </g>
  );
}

/** A cylinder: top ellipse centred on (x, y). */
function Cyl({ x, y, rx, h, tone = "green", top }: { x: number; y: number; rx: number; h: number; tone?: Tone; top?: Tone }) {
  const g = useG();
  const ry = rx / 2;
  return (
    <g>
      <path d={`M${x - rx} ${y} v${h} a${rx} ${ry} 0 0 0 ${rx * 2} 0 v${-h} Z`} fill={fill(g, tone, "s")} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={fill(g, top ?? tone, "t")} />
      <path d={`M${x - rx} ${y} a${rx} ${ry} 0 0 1 ${rx * 2} 0`} className="iso-hl" />
    </g>
  );
}

function Ball({ x, y, r, tone = "lime" }: { x: number; y: number; r: number; tone?: Tone }) {
  const g = useG();
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill(g, tone, "o")} />
      <ellipse cx={x - r * 0.32} cy={y - r * 0.38} rx={r * 0.28} ry={r * 0.16} transform={`rotate(-30 ${x - r * 0.32} ${y - r * 0.38})`} fill="#fff" opacity="0.7" />
    </g>
  );
}

/** A soft capsule figure: body and head. */
function Figure({ x, y, s, tone }: { x: number; y: number; s: number; tone: Tone }) {
  const g = useG();
  const w = 34 * s, h = 58 * s;
  return (
    <g>
      <ellipse cx={x} cy={y + 4} rx={w * 0.9} ry={w * 0.36} fill={`url(#${g}-shadow)`} />
      <path d={`M${x - w / 2} ${y} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} a${w / 2} ${w / 4} 0 0 1 ${-w} 0 Z`} fill={fill(g, tone, "s")} />
      <Ball x={x} y={y - h - 14 * s} r={15 * s} tone={tone} />
    </g>
  );
}

function Pin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const g = useG();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 52 C -6 38 -30 22 -30 0 a30 30 0 0 1 60 0 C 30 22 6 38 0 52 Z" fill={fill(g, "green", "o")} />
      <circle cx="0" cy="0" r="12" fill={fill(g, "white", "o")} />
      <ellipse cx="-12" cy="-16" rx="8" ry="4.5" transform="rotate(-35 -12 -16)" fill="#fff" opacity="0.65" />
    </g>
  );
}

/** A glossy speech bubble with text lines. */
function Bubble({ x, y, w = 92, tone = "white", flip }: { x: number; y: number; w?: number; tone?: Tone; flip?: boolean }) {
  const g = useG();
  const h = w * 0.56;
  const tail = flip ? `M${x + w - 22} ${y + h - 2} l 14 16 l -2 -16 Z` : `M${x + 18} ${y + h - 2} l -10 16 l 24 -16 Z`;
  return (
    <g>
      <path d={tail} fill={fill(g, tone, "t")} />
      <rect x={x} y={y} width={w} height={h} rx={h * 0.32} fill={fill(g, tone, "t")} />
      <rect x={x} y={y} width={w} height={h} rx={h * 0.32} className="iso-rim" />
      <rect x={x + 14} y={y + h * 0.3} width={w * 0.6} height="6" rx="3" className={tone === "white" ? "iso-line" : "iso-line iso-line--on"} />
      <rect x={x + 14} y={y + h * 0.56} width={w * 0.4} height="6" rx="3" className={tone === "white" ? "iso-line" : "iso-line iso-line--on"} opacity="0.6" />
    </g>
  );
}

/** Candles drawn onto a panel through its mapping function. */
function Candles({ map, n = 6, on = false }: { map: (a: number, b: number) => P; n?: number; on?: boolean }) {
  const ys = [0.32, 0.46, 0.38, 0.58, 0.52, 0.72, 0.66, 0.8];
  return (
    <g className={on ? "iso-candles iso-candles--on" : "iso-candles"}>
      {Array.from({ length: n }, (_, i) => {
        const a = 0.14 + (i * 0.72) / (n - 1), mid = ys[i], up = i % 3 !== 2;
        const b0 = mid - 0.1, b1 = mid + 0.1;
        return (
          <g key={i} className={up ? "is-up" : "is-down"} style={{ "--i": i } as React.CSSProperties}>
            <path d={`M${map(a, b0 - 0.08).join(" ")} L${map(a, b1 + 0.08).join(" ")}`} />
            <polygon points={pts([map(a - 0.035, b0), map(a + 0.035, b0), map(a + 0.035, b1), map(a - 0.035, b1)])} />
          </g>
        );
      })}
      <path className="iso-trend" d={`M${Array.from({ length: n }, (_, i) => map(0.14 + (i * 0.72) / (n - 1), ys[i] + 0.14).join(" ")).join(" L")}`} pathLength={1} />
    </g>
  );
}

function Podium({ tone = "green" as Tone }) {
  const g = useG();
  return (
    <g>
      <ellipse cx="200" cy="342" rx="168" ry="46" fill={`url(#${g}-shadow)`} />
      <Cyl x={200} y={300} rx={150} h={26} tone={tone} top="lime" />
      <ellipse cx="200" cy="300" rx="122" ry="61" className="iso-ring" />
    </g>
  );
}

export type IsoKind = "offline" | "online" | "mentorship" | "about" | "courses" | "video" | "funds" | "shield" | "books" | "calc" | "chat" | "vault";

function Scene({ kind }: { kind: IsoKind }) {
  switch (kind) {
    case "offline":
      return (
        <>
          <Podium />
          <Panel o={[96, 286]} w={150} h={118} tone="white">
            {(m) => <Candles map={m} />}
          </Panel>
          <Box x={262} y={288} s={36} h={22} tone="green" />
          <Box x={198} y={318} s={30} h={18} tone="white" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Pin x={300} y={150} s={1.1} /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={88} y={128} r={16} tone="lime" /></g>
        </>
      );
    case "online":
      return (
        <>
          <Podium />
          <Box x={206} y={292} s={86} h={9} tone="white" />
          <Panel o={[120, 292]} w={86} h={132} tone="ink" depth={8}>
            {(m) => <Candles map={m} n={6} on />}
          </Panel>
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Bubble x={262} y={118} w={96} tone="lime" flip /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={92} y={150} r={13} tone="green" /></g>
          <g className="iso-live"><circle cx="300" cy="226" r="9" /><circle cx="300" cy="226" r="9" className="iso-live__ring" /></g>
        </>
      );
    case "mentorship":
      return (
        <>
          <Podium />
          <Box x={292} y={300} s={17} h={12} tone="white" />
          <Box x={314} y={289} s={17} h={26} tone="lime" />
          <Box x={336} y={278} s={17} h={42} tone="green" />
          <Figure x={160} y={322} s={1.45} tone="green" />
          <Figure x={238} y={318} s={1.1} tone="lime" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Bubble x={70} y={96} w={96} tone="white" /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Bubble x={236} y={84} w={84} tone="lime" flip /></g>
        </>
      );
    case "about":
      return (
        <>
          <Podium />
          <House />
          <Box x={290} y={268} s={18} h={28} tone="green" />
          <Box x={312} y={279} s={14} h={44} tone="lime" />
          <Cyl x={96} y={300} rx={22} h={8} tone="lime" />
          <Cyl x={96} y={288} rx={22} h={8} tone="lime" />
          <Cyl x={96} y={276} rx={22} h={8} tone="lime" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Pin x={200} y={70} s={0.8} /></g>
        </>
      );
    case "courses":
      return (
        <>
          <Podium />
          <Box x={140} y={300} s={30} h={22} tone="white" />
          <Box x={200} y={286} s={30} h={44} tone="lime" />
          <Box x={260} y={272} s={30} h={70} tone="green" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Ball x={300} y={120} r={18} tone="lime" /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Pin x={110} y={150} s={0.8} /></g>
        </>
      );
    case "funds":
      return (
        <>
          <Podium />
          {[0, 1, 2, 3].map((k) => <Cyl key={`a${k}`} x={146} y={300 - k * 12} rx={30} h={10} tone="lime" />)}
          {[0, 1, 2, 3, 4, 5].map((k) => <Cyl key={`b${k}`} x={212} y={312 - k * 12} rx={30} h={10} tone="green" />)}
          {[0, 1, 2].map((k) => <Cyl key={`c${k}`} x={272} y={292 - k * 12} rx={30} h={10} tone="white" />)}
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><g transform="rotate(-18 300 130)"><Cyl x={300} y={130} rx={26} h={8} tone="lime" /></g></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={98} y={150} r={13} tone="green" /></g>
        </>
      );
    case "shield":
      return (
        <>
          <Podium />
          <ShieldMark />
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={306} y={128} r={15} tone="lime" /></g>
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Ball x={96} y={170} r={11} tone="green" /></g>
        </>
      );
    case "books":
      return (
        <>
          <Podium />
          <Box x={196} y={292} s={70} h={16} tone="green" />
          <Box x={200} y={272} s={64} h={16} tone="white" />
          <Box x={194} y={252} s={68} h={16} tone="lime" />
          <Box x={200} y={232} s={60} h={14} tone="green" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Bubble x={262} y={104} w={88} tone="white" flip /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={96} y={140} r={14} tone="lime" /></g>
        </>
      );
    case "calc":
      return (
        <>
          <Podium />
          <Box x={200} y={262} s={84} h={22} tone="white">
            <g>
              {[0, 1, 2].map((r) => [0, 1, 2].map((c) => {
                const x = 200 - 42 + c * 24 + r * 18, y = 262 - 16 + c * 12 - r * 9 + 14;
                return <polygon key={`${r}${c}`} points={pts([[x, y - 6], [x + 12, y], [x, y + 6], [x - 12, y]])} fill={r === 0 && c === 2 ? "#71dcfc" : "#ccd9e9"} />;
              }))}
            </g>
          </Box>
          <Panel o={[116, 262]} w={84} h={46} tone="ink" depth={6}>
            {(m) => <path d={`M${m(0.15, 0.3).join(" ")} L${m(0.4, 0.5).join(" ")} L${m(0.6, 0.42).join(" ")} L${m(0.85, 0.72).join(" ")}`} className="iso-trend iso-trend--on" pathLength={1} />}
          </Panel>
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Ball x={306} y={140} r={15} tone="lime" /></g>
        </>
      );
    case "chat":
      return (
        <>
          <Podium />
          <Figure x={200} y={318} s={1.3} tone="green" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Bubble x={64} y={120} w={104} tone="white" /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Bubble x={232} y={92} w={100} tone="lime" flip /></g>
        </>
      );
    case "vault":
      return (
        <>
          <Podium />
          <Box x={200} y={232} s={74} h={74} tone="green" />
          <ellipse cx="237" cy="288" rx="18" ry="24" transform="rotate(-27 237 288) skewX(-10)" fill="#71dcfc" />
          <ellipse cx="237" cy="288" rx="7" ry="9" transform="rotate(-27 237 288) skewX(-10)" fill="#0b2069" />
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Pin x={300} y={110} s={0.75} /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={96} y={150} r={13} tone="lime" /></g>
        </>
      );
    case "video":
      return (
        <>
          <Podium />
          <Panel o={[100, 290]} w={160} h={120} tone="ink" depth={8}>
            {(m) => (
              <g>
                <polygon points={pts([m(0.42, 0.34), m(0.42, 0.7), m(0.64, 0.52)])} className="iso-play" />
              </g>
            )}
          </Panel>
          <g className="iso-float" style={{ "--f": 0 } as React.CSSProperties}><Bubble x={262} y={110} w={90} tone="lime" flip /></g>
          <g className="iso-float" style={{ "--f": 1 } as React.CSSProperties}><Ball x={84} y={132} r={14} tone="green" /></g>
        </>
      );
  }
}

/** A glossy shield with a check, standing on the podium. */
function ShieldMark() {
  const g = useG();
  return (
    <g>
      <ellipse cx="200" cy="316" rx="70" ry="22" fill={`url(#${g}-shadow)`} />
      <path d="M206 128 L284 158 V222 C284 270 250 300 206 318 V128 Z" fill={fill(g, "green", "r")} />
      <path d="M200 124 L278 154 V218 C278 266 244 296 200 314 C156 296 122 266 122 218 V154 Z" fill={fill(g, "green", "o")} />
      <path d="M200 124 L278 154 V218 C278 266 244 296 200 314 C156 296 122 266 122 218 V154 Z" className="iso-rim" />
      <path d="M162 214 L190 242 L242 184" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="160" cy="170" rx="22" ry="9" transform="rotate(-24 160 170)" fill="#fff" opacity="0.45" />
    </g>
  );
}

/** A small house with a hip roof, on the podium. */
function House() {
  const g = useG();
  const x = 200, y = 236, s = 64, h = 62;
  const o = 1.16, ap: P = [x, y - 70];
  const L: P = [x - s * o, y + 4], F: P = [x, y + (s * o) / 2 + 4], R: P = [x + s * o, y + 4];
  return (
    <g>
      <Box x={x} y={y} s={s} h={h} tone="white" />
      <polygon points={pts([[x - 40, y + 28 + 10], [x - 22, y + 37 + 10], [x - 22, y + 37 + 46], [x - 40, y + 28 + 46]])} fill={fill(g, "green", "r")} />
      <polygon points={pts([[x + 18, y + 35], [x + 44, y + 22], [x + 44, y + 44], [x + 18, y + 57]])} fill={fill(g, "lime", "t")} />
      <polygon points={pts([L, F, ap])} fill={fill(g, "green", "l")} />
      <polygon points={pts([F, R, ap])} fill={fill(g, "green", "r")} />
      <path d={`M${L[0]} ${L[1]} L${ap[0]} ${ap[1]} L${R[0]} ${R[1]}`} className="iso-hl" />
      <path d={`M${F[0]} ${F[1]} L${ap[0]} ${ap[1]}`} className="iso-edge" />
    </g>
  );
}

/** One scene. `size` only sets the class; the SVG scales to its box. */
export function IsoArt({ kind, className = "" }: { kind: IsoKind; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Ctx.Provider value={`iso${id}`}>
      <svg className={`iso iso--${kind} ${className}`} viewBox="0 0 400 380" aria-hidden focusable="false">
        <Defs />
        <ellipse cx="200" cy="220" rx="190" ry="150" fill={`url(#iso${id}-glow)`} className="iso-glow" />
        <Scene kind={kind} />
      </svg>
    </Ctx.Provider>
  );
}

/** The iso scene that best matches a menu/topic icon. */
export const ISO_FOR: Record<string, IsoKind> = {
  class: "offline", screen: "online", person: "mentorship", grid: "courses", chart: "courses", pie: "funds",
  shield: "shield", rocket: "vault", live: "video", book: "books", calc: "calc", people: "mentorship",
  help: "chat", spark: "about", mail: "chat", pin: "offline",
};

/** Drop-in for the old flat MiniArt in illustration slots: the matching iso scene. */
export function SceneArt({ k }: { k: string }) {
  const kind = (ISO_FOR[k] ?? (k in ISO_FOR ? undefined : (k as IsoKind))) ?? "courses";
  return <IsoArt kind={kind} className="iso-slot" />;
}
