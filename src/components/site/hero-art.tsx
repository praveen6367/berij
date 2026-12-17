import Image from "next/image";
import type { IconKey } from "@/content/site";
import { socials } from "@/content/berij";
import { MARKS } from "@/content/social-icons";
import { Icon } from "./icons";
import { Candles, MiniArt } from "./mini-art";
import { IsoArt, type IsoKind } from "./iso-art";

/**
 * Hero compositions for inner pages: the homepage's green-glass cards, cut-out
 * people and small motion, arranged per page. All decorative (aria-hidden).
 */
export type ArtKind =
  | "courses" | "learn" | "about" | "services" | "tools" | "community" | "contact" | "help"
  | "advisory" | "funds" | "insurance" | "unlisted" | "live";

const SPARK = "M12 2c.7 5.4 2.6 7.3 8 8-5.4.7-7.3 2.6-8 8-.7-5.4-2.6-7.3-8-8 5.4-.7 7.3-2.6 8-8Z";

function Chip({ icon, children, className = "", style }: { icon?: IconKey; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`ba-glass ba-chip ba-float ${className}`} style={style}>
      {icon && <span className="ba-chip__ic"><Icon k={icon} /></span>}
      <span>{children}</span>
    </div>
  );
}

export function CandleCard({ className = "", style, live = false }: { className?: string; style?: React.CSSProperties; live?: boolean }) {
  return (
    <div className={`ba-glass ba-candle ba-float ${className}`} style={style}>
      <div className="ba-candle__top">
        <span className="ba-dots"><i /><i /><i /></span>
        {live ? <b className="ba-live">LIVE</b> : <span className="ba-candle__t">Market practice</span>}
      </div>
      <svg viewBox="0 0 220 110" className="ba-candle__svg ma">
        {[25, 55, 85].map((y) => <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="rgba(255,255,255,.08)" />)}
        <Candles x={8} y={14} n={12} w={11} gap={6.5} h={86} seed={7} />
      </svg>
      <div className="ba-candle__foot"><span>09:15 open</span><span>15:30 close</span></div>
    </div>
  );
}

function Photo({ src, sizes = "(max-width: 900px) 80vw, 560px" }: { src: string; sizes?: string }) {
  return (
    <div className="ba-photo">
      <Image src={src} alt="" fill sizes={sizes} priority />
    </div>
  );
}

function Orbit() {
  const inner: IconKey[] = ["chart", "pie", "shield"];
  const outer: IconKey[] = ["rocket", "live", "class", "people"];
  return (
    <div className="ba-orbit">
      <span className="ba-orbit__glow" />
      <svg className="ba-orbit__lines" viewBox="0 0 400 400"><circle cx="200" cy="200" r="104" /><circle cx="200" cy="200" r="176" /></svg>
      {[inner, outer].map((ring, ri) => (
        <div key={ri} className={`ba-orbit__ring ba-orbit__ring--${ri}`}>
          {ring.map((k, i) => (
            <span key={k} className="ba-orbit__item" style={{ "--a": `${(360 / ring.length) * i + ri * 22}deg` } as React.CSSProperties}>
              <span className="ba-glass ba-orbit__tile"><Icon k={k} /></span>
            </span>
          ))}
        </div>
      ))}
      <div className="ba-orbit__core">
        <svg viewBox="0 0 24 24"><path d={SPARK} /></svg>
      </div>
    </div>
  );
}

function Growth({ title = "A monthly SIP, illustrated" }: { title?: string }) {
  const bars = Array.from({ length: 10 }, (_, i) => ({ inv: 8 + i * 6, gain: Math.round(Math.pow(1.32, i) * 2) }));
  return (
    <div className="ba-glass ba-growth ba-float">
      <div className="ba-growth__head"><b>{title}</b><span>Illustration only</span></div>
      <svg viewBox="0 0 260 150" className="ba-growth__svg">
        {bars.map((b, i) => (
          <g key={i} className="ba-grow" style={{ "--i": i } as React.CSSProperties}>
            <rect x={10 + i * 25} y={140 - b.inv} width="15" height={b.inv} rx="3" fill="#71dcfc" />
            <rect x={10 + i * 25} y={140 - b.inv - b.gain} width="15" height={b.gain} rx="3" fill="#2b5ad5" />
          </g>
        ))}
        <path className="ba-draw" d="M17 128 C80 120 140 104 180 80 S235 22 252 10" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" pathLength={1} />
      </svg>
      <div className="ba-growth__slider"><i /><b /></div>
      <div className="ba-legend"><span><i style={{ background: "#71dcfc" }} />Invested</span><span><i style={{ background: "#2b5ad5" }} />Growth</span></div>
    </div>
  );
}

function Donut() {
  const segs = [{ a: 50, c: "#2b5ad5", l: "Equity" }, { a: 30, c: "#71dcfc", l: "Debt" }, { a: 20, c: "#57b4eb", l: "Hybrid" }];
  let off = 0;
  return (
    <div className="ba-glass ba-donut ba-float">
      <div className="ba-growth__head"><b>A diversified mix</b><span>Example</span></div>
      <svg viewBox="0 0 160 160" className="ba-donut__svg">
        <circle cx="80" cy="80" r="56" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="22" />
        {segs.map((s, i) => {
          const el = <circle key={s.l} className="ba-seg" cx="80" cy="80" r="56" fill="none" stroke={s.c} strokeWidth="22" pathLength={100} style={{ "--a": s.a - 1.5, "--o": -off, "--i": i } as React.CSSProperties} />;
          off += s.a;
          return el;
        })}
      </svg>
      <div className="ba-legend ba-legend--col">{segs.map((s) => <span key={s.l}><i style={{ background: s.c }} />{s.l}</span>)}</div>
    </div>
  );
}

function Shield() {
  return (
    <div className="ba-shield">
      <span className="ba-orbit__glow" />
      <svg viewBox="0 0 200 220" className="ba-shield__svg">
        <defs><linearGradient id="ba-sh" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#5478d5" /><stop offset="1" stopColor="#0b1542" /></linearGradient></defs>
        <path d="M100 10 180 40V104C180 156 146 190 100 210 54 190 20 156 20 104V40Z" fill="url(#ba-sh)" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
        <path className="ba-draw" d="m66 108 24 24 46-52" fill="none" stroke="#71dcfc" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      </svg>
      <Chip icon="person" className="ba-at" style={{ "--x": "0%", "--y": "18%", "--dl": "-1s" } as React.CSSProperties}>Life cover</Chip>
      <Chip icon="shield" className="ba-at" style={{ "--rx": "0%", "--y": "6%", "--dl": "-3s" } as React.CSSProperties}>Health cover</Chip>
      <Chip icon="help" className="ba-at" style={{ "--rx": "0%", "--y": "78%", "--dl": "-2s" } as React.CSSProperties}>Medical emergencies</Chip>
    </div>
  );
}

function Stairs() {
  return (
    <div className="ba-glass ba-stairs ba-float">
      <div className="ba-growth__head"><b>Private → listed</b><span>Risks first</span></div>
      <svg viewBox="0 0 260 160" className="ba-growth__svg">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} className="ba-grow" x={14 + i * 40} y={150 - 20 - i * 20} width="30" height={20 + i * 20} rx="5" fill={i < 4 ? "rgba(113, 220, 252,.85)" : "#2b5ad5"} style={{ "--i": i } as React.CSSProperties} />
        ))}
        <line x1="174" x2="174" y1="10" y2="150" stroke="rgba(255,255,255,.4)" strokeDasharray="4 5" />
        <path className="ba-draw" d="M29 118 L69 100 L109 86 L149 58 L189 44 L229 18" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      </svg>
      <div className="ba-legend"><span><i style={{ background: "#71dcfc" }} />Unlisted</span><span><i style={{ background: "#2b5ad5" }} />After listing</span></div>
    </div>
  );
}

function LiveScreen() {
  return (
    <div className="ba-live-wrap">
      <div className="ba-glass ba-screen">
        <div className="ba-candle__top"><span className="ba-dots"><i /><i /><i /></span><b className="ba-live">LIVE</b></div>
        <div className="ba-screen__vid">
          <video src="/media/depth/screen.mp4" autoPlay muted loop playsInline preload="metadata" />
        </div>
      </div>
      <Chip icon="live" className="ba-at" style={{ "--x": "-4%", "--y": "70%", "--dl": "-2s" } as React.CSSProperties}>09:15 market open</Chip>
      <Chip icon="chart" className="ba-at" style={{ "--rx": "0%", "--y": "-2%", "--dl": "-4s" } as React.CSSProperties}>Reasoning out loud</Chip>
    </div>
  );
}

function SocialCloud() {
  const pos = [[50, 6], [88, 28], [88, 70], [50, 92], [12, 70], [12, 28]];
  const color: Record<string, string> = { telegram: "#229ed9", youtube: "#ff0033", instagram: "#d6249f", linkedin: "#0a66c2", facebook: "#0866ff", whatsapp: "#2942e5" };
  return (
    <div className="ba-cloud">
      <span className="ba-orbit__glow" />
      <svg className="ba-cloud__lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {pos.map(([x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} pathLength={1} />)}
      </svg>
      {socials.map((s, i) => (
        <span key={s.key} className="ba-cloud__node" style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%`, "--c": color[s.key], "--dl": `${-i * 0.9}s` } as React.CSSProperties}>
          <span className="ba-cloud__tile"><svg viewBox="0 0 24 24"><path d={MARKS[s.key].d} /></svg></span>
        </span>
      ))}
      <div className="ba-orbit__core"><svg viewBox="0 0 24 24"><path d={SPARK} /></svg></div>
    </div>
  );
}

function Chat() {
  return (
    <div className="ba-glass ba-chat ba-float">
      <div className="ba-chat__head">
        <span className="ba-chat__av"><svg viewBox="0 0 24 24"><path d={SPARK} /></svg></span>
        <span><b>Berij Financial Services</b><small>WhatsApp</small></span>
      </div>
      <div className="ba-chat__body">
        <p className="ba-msg ba-msg--me" style={{ "--i": 0 } as React.CSSProperties}>Hi! I&apos;m new to the market. Which course should I start with?</p>
        <p className="ba-msg ba-typing" style={{ "--i": 1 } as React.CSSProperties}><i /><i /><i /></p>
        <p className="ba-msg" style={{ "--i": 2 } as React.CSSProperties}>Start with basic to advanced: theory first, then live practice. Offline in Kolhapur or online.</p>
        <p className="ba-msg ba-msg--me" style={{ "--i": 3 } as React.CSSProperties}>Perfect, can I visit the office?</p>
      </div>
    </div>
  );
}

function Faq() {
  return (
    <div className="ba-faq">
      <span className="ba-orbit__glow" />
      {["Who are the courses for?", "Do I need prior knowledge?", "How long does it take?"].map((q, i) => (
        <div key={q} className={`ba-glass ba-faq__q ba-float${i === 1 ? " is-open" : ""}`} style={{ "--i": i, "--dl": `${-i * 1.4}s` } as React.CSSProperties}>
          <span className="ba-faq__mark">?</span>
          <span className="ba-faq__txt">
            <b>{q}</b>
            {i === 1 && <span className="ba-faq__a"><i /><i /><i /></span>}
          </span>
        </div>
      ))}
    </div>
  );
}

function PostStack() {
  const posts: { k: IconKey; t: string }[] = [{ k: "chart", t: "How the market works" }, { k: "shield", t: "Spot a bad tip" }, { k: "pie", t: "SIP or lumpsum?" }];
  return (
    <div className="ba-stack">
      {posts.map((p, i) => (
        <div key={p.t} className="ba-glass ba-stack__card" style={{ "--i": i } as React.CSSProperties}>
          <div className="ba-stack__art"><MiniArt k={p.k} /></div>
          <b>{p.t}</b>
          <span><i /><i /></span>
        </div>
      ))}
    </div>
  );
}

export function HeroArt({ kind, image }: { kind: ArtKind; image?: string }) {
  switch (kind) {
    case "courses":
      return (
        <div className="ba ba--photo">
          <Photo src="/media/hero/courses-cut.webp" />
          <Chip icon="class" className="ba-at" style={{ "--x": "2%", "--y": "8%", "--dl": "-2s" } as React.CSSProperties}>Basic to advanced</Chip>
          <Chip icon="live" className="ba-at" style={{ "--rx": "0%", "--y": "88%", "--dl": "-4s" } as React.CSSProperties}>Theory, then live practice</Chip>
        </div>
      );
    case "learn":
      return (
        <div className="ba ba--photo">
          <Photo src="/media/hero/learn-cut.webp" />
          <PostStack />
        </div>
      );
    case "about":
      return (
        <div className="ba ba--photo ba--wide">
          <Photo src="/media/hero/mission-cut.webp" />
          <Chip icon="pin" className="ba-at" style={{ "--x": "4%", "--y": "56%", "--dl": "-1s" } as React.CSSProperties}>Kolhapur, Maharashtra</Chip>
          <Chip icon="spark" className="ba-at" style={{ "--x": "16%", "--y": "78%", "--dl": "-3s" } as React.CSSProperties}>Understanding first</Chip>
        </div>
      );
    case "services": return <div className="ba"><Orbit /></div>;
    case "tools": return <div className="ba ba--center"><Growth /><Chip icon="calc" className="ba-at" style={{ "--rx": "0%", "--y": "84%", "--dl": "-2s" } as React.CSSProperties}>Move the sliders</Chip></div>;
    case "advisory": return <div className="ba ba--center"><Growth title="Growth with discipline" /><Chip icon="shield" className="ba-at" style={{ "--x": "-2%", "--y": "82%", "--dl": "-2s" } as React.CSSProperties}>Risk limits built in</Chip></div>;
    case "funds": return <div className="ba ba--center"><Donut /><Chip icon="calc" className="ba-at" style={{ "--rx": "0%", "--y": "84%", "--dl": "-3s" } as React.CSSProperties}>SIP or lumpsum</Chip></div>;
    case "insurance": return <div className="ba"><Shield /></div>;
    case "unlisted": return <div className="ba ba--center"><Stairs /><Chip icon="shield" className="ba-at" style={{ "--rx": "0%", "--y": "84%", "--dl": "-2s" } as React.CSSProperties}>Lock-ins explained first</Chip></div>;
    case "live": return <div className="ba ba--center"><LiveScreen /></div>;
    case "community": return <div className="ba"><SocialCloud /></div>;
    case "contact": return <div className="ba ba--center"><Chat /></div>;
    case "help": return <div className="ba"><Faq /></div>;
  }
  return image ? <div className="ba ba--photo"><Photo src={image} /></div> : null;
}

/** A course hero: the course's glossy scene with one chip that names the format. */
export function CourseArt({ kind, chip }: { kind: IsoKind; chip: string }) {
  return (
    <div className="ba ba--iso">
      <IsoArt kind={kind} />
      <Chip icon={kind === "online" ? "screen" : kind === "offline" ? "pin" : "person"} className="ba-at ba-iso-chip">{chip}</Chip>
    </div>
  );
}

/** A large article cover built from the topic's illustration. */
export function CoverArt({ k }: { k: IconKey }) {
  return (
    <div className="ba ba--center">
      <div className="ba-glass ba-cover ba-float"><MiniArt k={k} /></div>
    </div>
  );
}
