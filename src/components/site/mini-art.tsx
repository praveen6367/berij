import type { IconKey } from "@/content/site";

/**
 * Small animated illustrations for card tops, one per topic. 200 × 120, brand greens,
 * drawn in SVG. They play once when the card reveals and keep a gentle loop on hover.
 */
const C = { ink: "#0c0d14", g: "#2b5ad5", g2: "#163591", lime: "#71dcfc", mint: "#bfd9ee", pale: "#e9f2f9" };

function Candles({ x = 0, y = 0, n = 9, w = 9, gap = 6, h = 60, seed = 3 }: { x?: number; y?: number; n?: number; w?: number; gap?: number; h?: number; seed?: number }) {
  const rng = { s: seed };
  const rnd = () => {
    rng.s = (rng.s * 9301 + 49297) % 233280;
    return rng.s / 233280;
  };
  let p = h * 0.6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const o = p, c = Math.max(8, Math.min(h - 6, p - (rnd() - 0.38) * 18));
    const top = Math.min(o, c), bot = Math.max(o, c);
    const up = c < o;
    out.push(
      <g key={i} className="ma-candle" style={{ "--i": i } as React.CSSProperties}>
        <line x1={x + i * (w + gap) + w / 2} x2={x + i * (w + gap) + w / 2} y1={y + top - 5 - rnd() * 6} y2={y + bot + 4 + rnd() * 6} stroke={up ? C.g : C.g2} strokeWidth="1.5" />
        <rect x={x + i * (w + gap)} y={y + top} width={w} height={Math.max(3, bot - top)} rx="2" fill={up ? C.g : C.lime} />
      </g>,
    );
    p = c;
  }
  return <g>{out}</g>;
}

const ART: Record<IconKey, React.ReactNode> = {
  chart: (
    <>
      {[30, 55, 80].map((y) => <line key={y} x1="20" x2="180" y1={y} y2={y} stroke={C.mint} strokeDasharray="3 5" />)}
      <path className="ma-fill" d="M20 92 C50 88 60 70 85 72 S120 50 140 46 S170 24 180 20 V100 H20Z" fill="url(#ma-gr)" />
      <path className="ma-draw" d="M20 92 C50 88 60 70 85 72 S120 50 140 46 S170 24 180 20" fill="none" stroke={C.g} strokeWidth="3" strokeLinecap="round" pathLength={1} />
      <circle className="ma-pop" cx="180" cy="20" r="6" fill={C.lime} stroke={C.g2} strokeWidth="2" />
    </>
  ),
  pie: (
    <>
      <circle cx="70" cy="60" r="34" fill="none" stroke={C.pale} strokeWidth="18" />
      <circle className="ma-seg" cx="70" cy="60" r="34" fill="none" stroke={C.g} strokeWidth="18" pathLength={100} style={{ "--a": 45, "--o": 0 } as React.CSSProperties} />
      <circle className="ma-seg" cx="70" cy="60" r="34" fill="none" stroke={C.lime} strokeWidth="18" pathLength={100} style={{ "--a": 30, "--o": -45 } as React.CSSProperties} />
      <circle className="ma-seg" cx="70" cy="60" r="34" fill="none" stroke={C.g2} strokeWidth="18" pathLength={100} style={{ "--a": 25, "--o": -75 } as React.CSSProperties} />
      {[0, 1, 2].map((i) => (
        <g key={i} className="ma-row" style={{ "--i": i } as React.CSSProperties}>
          <rect x="122" y={34 + i * 20} width="10" height="10" rx="3" fill={[C.g, C.lime, C.g2][i]} />
          <rect x="138" y={36 + i * 20} width={[40, 30, 22][i]} height="6" rx="3" fill={C.mint} />
        </g>
      ))}
    </>
  ),
  shield: (
    <>
      <circle className="ma-orbit" cx="100" cy="60" r="46" fill="none" stroke={C.mint} strokeDasharray="2 7" />
      <path className="ma-draw" d="M100 20 132 32V58C132 80 118 94 100 102 82 94 68 80 68 58V32Z" fill={C.pale} stroke={C.g} strokeWidth="3" strokeLinejoin="round" pathLength={1} />
      <path className="ma-draw ma-late" d="m86 60 10 10 20-22" fill="none" stroke={C.g2} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      <circle className="ma-sat" cx="146" cy="60" r="6" fill={C.lime} />
    </>
  ),
  rocket: (
    <>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} className="ma-bar" x={28 + i * 28} y={96 - (i + 1) * 14} width="18" height={(i + 1) * 14} rx="4" fill={i === 4 ? C.g : C.mint} style={{ "--i": i } as React.CSSProperties} />)}
      <path className="ma-draw" d="M30 80 L60 66 L88 70 L118 46 L150 30" fill="none" stroke={C.g2} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      <path className="ma-pop" d="M150 30 l-12 0 M150 30 l0 12" stroke={C.g2} strokeWidth="3" strokeLinecap="round" />
      <circle className="ma-pop" cx="172" cy="22" r="5" fill={C.lime} />
    </>
  ),
  live: (
    <>
      <rect x="22" y="14" width="156" height="92" rx="12" fill={C.ink} />
      <Candles x={36} y={30} n={8} w={9} gap={8} h={62} seed={11} />
      <rect className="ma-blink" x="132" y="22" width="38" height="14" rx="7" fill="#e5533d" />
      <text x="151" y="32" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff" fontFamily="sans-serif">LIVE</text>
    </>
  ),
  book: (
    <>
      <path d="M100 30C82 22 56 22 36 28V98C56 92 82 92 100 100Z" fill={C.pale} stroke={C.g2} strokeWidth="2" />
      <path d="M100 30C118 22 144 22 164 28V98C144 92 118 92 100 100Z" fill="#fff" stroke={C.g2} strokeWidth="2" />
      <path className="ma-page" d="M100 30C118 22 144 22 164 28V98C144 92 118 92 100 100Z" fill={C.lime} stroke={C.g2} strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => <rect key={i} className="ma-row" x="48" y={42 + i * 12} width={[38, 30, 40, 24][i]} height="4" rx="2" fill={C.g} style={{ "--i": i } as React.CSSProperties} />)}
      {[0, 1, 2].map((i) => <rect key={`r${i}`} className="ma-row" x="114" y={42 + i * 12} width={[36, 28, 34][i]} height="4" rx="2" fill={C.mint} style={{ "--i": i + 4 } as React.CSSProperties} />)}
    </>
  ),
  calc: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} className="ma-bar" x={30 + i * 24} y={84 - (i + 1) * 9 - i * i * 1.6} width="14" height={(i + 1) * 9 + i * i * 1.6} rx="3" fill={i > 3 ? C.g : C.mint} style={{ "--i": i } as React.CSSProperties} />)}
      <rect x="28" y="98" width="144" height="5" rx="2.5" fill={C.pale} />
      <rect className="ma-track" x="28" y="98" width="144" height="5" rx="2.5" fill={C.g} />
      <circle className="ma-knob" cx="28" cy="100.5" r="7" fill="#fff" stroke={C.g} strokeWidth="3" />
    </>
  ),
  people: (
    <>
      <path className="ma-draw" d="M56 58 Q100 20 144 58" fill="none" stroke={C.mint} strokeWidth="2" strokeDasharray="4 5" pathLength={1} />
      {[[56, 66, C.g], [100, 48, C.lime], [144, 66, C.g2]].map(([x, y, f], i) => (
        <g key={i} className="ma-bob" style={{ "--i": i } as React.CSSProperties}>
          <circle cx={x as number} cy={y as number} r="16" fill={f as string} />
          <circle cx={x as number} cy={(y as number) - 4} r="5.5" fill="#fff" />
          <path d={`M${(x as number) - 9} ${(y as number) + 10}c2-6 16-6 18 0`} fill="#fff" />
        </g>
      ))}
      <rect className="ma-row" x="70" y="92" width="60" height="8" rx="4" fill={C.pale} style={{ "--i": 3 } as React.CSSProperties} />
    </>
  ),
  grid: (
    <>
      {[0, 1, 2, 3].map((i) => <rect key={i} className="ma-tile" x={52 + (i % 2) * 52} y={14 + Math.floor(i / 2) * 48} width="44" height="42" rx="10" fill={[C.g, C.mint, C.lime, C.g2][i]} style={{ "--i": i } as React.CSSProperties} />)}
    </>
  ),
  class: (
    <>
      <rect x="40" y="14" width="120" height="62" rx="8" fill="#fff" stroke={C.g2} strokeWidth="2" />
      <path className="ma-draw" d="M54 62 74 48 92 54 114 34 146 26" fill="none" stroke={C.g} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      {[64, 100, 136].map((x, i) => (
        <g key={x} className="ma-bob" style={{ "--i": i } as React.CSSProperties}>
          <circle cx={x} cy="92" r="7" fill={i === 1 ? C.g : C.mint} />
          <path d={`M${x - 11} 110c2-8 20-8 22 0`} fill={i === 1 ? C.g : C.mint} />
        </g>
      ))}
    </>
  ),
  screen: (
    <>
      <rect x="34" y="14" width="132" height="80" rx="10" fill={C.ink} />
      <path d="M24 100h152l-8 8H32Z" fill={C.g2} />
      <circle className="ma-pop" cx="100" cy="50" r="16" fill={C.g} />
      <path d="m95 42 13 8-13 8Z" fill="#fff" />
      <rect x="48" y="80" width="104" height="4" rx="2" fill="#2e313f" />
      <rect className="ma-track" x="48" y="80" width="104" height="4" rx="2" fill={C.lime} />
    </>
  ),
  person: (
    <>
      <circle cx="80" cy="60" r="38" fill="none" stroke={C.pale} strokeWidth="6" />
      <circle className="ma-ring" cx="80" cy="60" r="38" fill="none" stroke={C.g} strokeWidth="6" strokeLinecap="round" pathLength={1} transform="rotate(-90 80 60)" />
      <circle cx="80" cy="52" r="12" fill={C.g2} />
      <path d="M58 84c4-14 40-14 44 0" fill={C.g2} />
      <g className="ma-pop">
        <rect x="122" y="26" width="58" height="30" rx="12" fill={C.lime} />
        <path d="m130 56 4 8 6-8Z" fill={C.lime} />
        <rect x="131" y="36" width="34" height="4" rx="2" fill={C.ink} opacity=".6" />
        <rect x="131" y="44" width="22" height="4" rx="2" fill={C.ink} opacity=".35" />
      </g>
    </>
  ),
  spark: (
    <>
      <g className="ma-spin" style={{ transformOrigin: "100px 60px" }}>
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1="100" y1="14" x2="100" y2="24" stroke={C.mint} strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30} 100 60)`} />)}
      </g>
      <path className="ma-pop" d="M100 28c3 22 10 29 32 32-22 3-29 10-32 32-3-22-10-29-32-32 22-3 29-10 32-32Z" fill={C.g} />
    </>
  ),
  help: (
    <>
      <g className="ma-pop">
        <rect x="26" y="18" width="96" height="40" rx="16" fill={C.pale} stroke={C.mint} />
        <text x="44" y="45" fontSize="20" fontWeight="700" fill={C.g2} fontFamily="sans-serif">?</text>
        <rect x="62" y="31" width="46" height="5" rx="2.5" fill={C.g2} opacity=".5" />
        <rect x="62" y="41" width="30" height="5" rx="2.5" fill={C.g2} opacity=".3" />
      </g>
      <g className="ma-pop ma-late">
        <rect x="78" y="64" width="98" height="42" rx="16" fill={C.g} />
        {[0, 1, 2].map((i) => <rect key={i} className="ma-row" x="92" y={74 + i * 9} width={[70, 56, 40][i]} height="4.5" rx="2.2" fill="#fff" style={{ "--i": i + 3 } as React.CSSProperties} />)}
      </g>
    </>
  ),
  mail: (
    <>
      <rect x="44" y="44" width="112" height="64" rx="10" fill={C.pale} stroke={C.g2} strokeWidth="2" />
      <g className="ma-rise">
        <rect x="58" y="22" width="84" height="56" rx="6" fill="#fff" stroke={C.mint} />
        <rect x="68" y="34" width="50" height="5" rx="2.5" fill={C.g} />
        <rect x="68" y="44" width="62" height="4" rx="2" fill={C.mint} />
        <rect x="68" y="52" width="40" height="4" rx="2" fill={C.mint} />
      </g>
      <path d="M44 56 100 88 156 56V98a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10Z" fill={C.g} />
    </>
  ),
  pin: (
    <>
      {[30, 60, 90].map((y) => <line key={y} x1="10" x2="190" y1={y} y2={y} stroke={C.mint} />)}
      {[50, 100, 150].map((x) => <line key={x} y1="6" y2="114" x1={x} x2={x} stroke={C.mint} />)}
      <path className="ma-draw" d="M20 100C60 96 70 70 100 66S140 50 120 36" fill="none" stroke={C.g} strokeWidth="3" strokeDasharray="1 0" strokeLinecap="round" pathLength={1} />
      <g className="ma-drop">
        <path d="M120 40s-14-12-14-22a14 14 0 0 1 28 0c0 10-14 22-14 22Z" fill={C.g2} />
        <circle cx="120" cy="18" r="5" fill={C.lime} />
      </g>
    </>
  ),
};

export function MiniArt({ k }: { k: IconKey }) {
  return (
    <svg className="ma" viewBox="0 0 200 120" aria-hidden>
      <defs>
        <linearGradient id="ma-gr" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2b5ad5" stopOpacity=".35" />
          <stop offset="1" stopColor="#2b5ad5" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ART[k]}
    </svg>
  );
}

export { Candles };
