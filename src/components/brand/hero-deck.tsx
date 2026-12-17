"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { programs } from "@/content/berij";
import { BrandMark } from "./brand";
import "@/styles/berij-hero-deck.css";

/* ==========================================================================
   Hero deck: overlapped cards. The front card plays a short motion sequence
   on its phone, modelled on the reference: widgets scroll like a feed with a
   vertical motion blur, white pop-ups grow out over a glass phone and type in,
   and the caption peels off and types back on along a curl. When the
   sequence ends, the deck turns to the next card.
   Facts come from content/berij.ts and the "spot a bad tip" guide; every
   chart, figure and gauge inside a phone is an illustration and says so.
   ========================================================================== */

const STEP_MS = 2400;
const fee = (k: "offline" | "online" | "mentorship") => programs.find((p) => p.key === k)?.fee ?? "";

type Scene =
  | "candles" | "plan" | "checklist"
  | "live" | "doubt" | "timeline4"
  | "goals" | "gauge-risk" | "timeline12"
  | "tip" | "flags" | "gauge-fraud"
  | "orbit" | "sip" | "cover";

type Card = {
  key: string;
  icon: IconKind;
  label: string;
  bold: string;
  rest: string;
  body: string;
  stats: [string, string][];
  glow: [string, string];
  steps: { caption: string; scene: Scene }[];
};

const CARDS: Card[] = [
  {
    key: "offline",
    icon: "class",
    label: "Offline course",
    bold: "Learn face to face",
    rest: "in our Kolhapur classroom",
    body: "A month of market theory, then three months practising in the live market with your mentors beside you.",
    stats: [[fee("offline"), "Course fee"], ["4 months", "Theory, then practice"]],
    glow: ["#1d4fd8", "#22b8f0"],
    steps: [
      { caption: "Read the chart for yourself", scene: "candles" },
      { caption: "Plan the trade before you take it", scene: "plan" },
      { caption: "Then practise it in the live market", scene: "checklist" },
    ],
  },
  {
    key: "online",
    icon: "screen",
    label: "Online course",
    bold: "The same mentors,",
    rest: "live from any city",
    body: "The classroom curriculum, taught live online, so you can learn without changing your routine.",
    stats: [[fee("online"), "Course fee"], ["Live", "Online batches"]],
    glow: ["#3b2fd9", "#2f7bff"],
    steps: [
      { caption: "Join the class live", scene: "live" },
      { caption: "Ask while the market moves", scene: "doubt" },
      { caption: "Basic to advanced, in four months", scene: "timeline4" },
    ],
  },
  {
    key: "mentorship",
    icon: "person",
    label: "Mentorship",
    bold: "One mentor,",
    rest: "one full year",
    body: "Three months of deep theory, then nine months of practice built around your goals and your risk.",
    stats: [[fee("mentorship"), "Programme fee"], ["12 months", "One-to-one"]],
    glow: ["#1239a6", "#5b8cff"],
    steps: [
      { caption: "A plan shaped around you", scene: "goals" },
      { caption: "Rules that protect your capital", scene: "gauge-risk" },
      { caption: "Theory, then nine months of practice", scene: "timeline12" },
    ],
  },
  {
    key: "fraud",
    icon: "shield",
    label: "Fraud awareness",
    bold: "Spot a bad tip",
    rest: "before it costs you",
    body: "Most market frauds follow the same script: guaranteed returns, pressure to act now, profits you can't verify.",
    stats: [["6", "Red flags explained"], ["6 min", "Free guide"]],
    glow: ["#c0263f", "#2456e6"],
    steps: [
      { caption: "A “sure-shot” tip arrives", scene: "tip" },
      { caption: "Red flags that show the risk", scene: "flags" },
      { caption: "Check before you trust", scene: "gauge-fraud" },
    ],
  },
  {
    key: "invest",
    icon: "pie",
    label: "Investment services",
    bold: "Invest and protect",
    rest: "under one roof",
    body: "Advisory and portfolio management, mutual funds and insurance, from the team that teaches you.",
    stats: [["Mutual funds", "Goal-based SIPs"], ["Insurance", "Life and health cover"]],
    glow: ["#6a2fd9", "#2f6bff"],
    steps: [
      { caption: "Everything in one place", scene: "orbit" },
      { caption: "Steady, goal-based investing", scene: "sip" },
      { caption: "Cover for what matters most", scene: "cover" },
    ],
  },
];

/* ---------- small helpers ---------- */

/** count from 0 to `to` once mounted */
function useCount(to: number, ms = 1400, delay = 0, live = true) {
  const [v, setV] = useState(live ? 0 : to);
  useEffect(() => {
    if (!live) return;
    let raf = 0;
    let start = 0;
    const t = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const p = Math.min(1, (now - start) / ms);
        setV(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
    };
  }, [to, ms, delay, live]);
  return v;
}

/** split text into letters; `reverse` numbers them from the end, for peeling a line off */
function Letters({ text, step = 22, delay = 0, className = "", reverse = false }: { text: string; step?: number; delay?: number; className?: string; reverse?: boolean }) {
  const words = text.split(" ");
  const starts = words.map((_, wi) => words.slice(0, wi).reduce((n, w) => n + w.length + 1, 0));
  const total = text.length;
  return (
    <span className={`hd-letters ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="hd-word" aria-hidden>
            {[...w].map((ch, ci) => {
              const n = starts[wi] + ci;
              return (
                <span key={ci} style={{ "--i": reverse ? total - 1 - n : n, "--d": `${delay}ms`, "--s": `${step}ms` } as React.CSSProperties}>
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

type IconKind = "class" | "screen" | "person" | "shield" | "pie";
function CardIcon({ k }: { k: IconKind }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      {k === "class" && (<><rect x="3" y="4" width="18" height="12" rx="2" {...p} /><path d="M7 12l3-3 2 2 4-4M8 20h8M12 16v4" {...p} /></>)}
      {k === "screen" && (<><rect x="2.5" y="4" width="19" height="13" rx="2" {...p} /><path d="M10 8.5v5l4-2.5z" {...p} /><path d="M8 20.5h8" {...p} /></>)}
      {k === "person" && (<><circle cx="12" cy="8" r="3.5" {...p} /><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" {...p} /></>)}
      {k === "shield" && (<><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" {...p} /><path d="M12 8v4.5M12 15.6v.2" {...p} /></>)}
      {k === "pie" && (<><path d="M12 3a9 9 0 1 0 9 9h-9z" {...p} /><path d="M15 3.5A8.5 8.5 0 0 1 20.5 9H15z" {...p} /></>)}
    </svg>
  );
}

/* ---------- phone screens ---------- */

function Screen({ scene, live }: { scene: Scene; live: boolean }) {
  switch (scene) {
    case "candles": return <Candles />;
    case "plan": return <Plan live={live} />;
    case "checklist": return <Checklist items={["Support and resistance", "Position size", "Stop-loss set", "Trade journalled"]} title="Practice session" />;
    case "live": return <Live />;
    case "doubt": return <Doubt />;
    case "timeline4": return <Timeline title="Your course" a={["Theory", "1 month", 1]} b={["Live practice", "3 months", 3]} />;
    case "goals": return <Goals />;
    case "gauge-risk": return <GaugePop live={live} title="Risk per trade" value={1} max={5} unit="%" note="Example rule" tone="ok" verdict="Capital first" />;
    case "timeline12": return <Timeline title="Your year" a={["Deep theory", "3 months", 3]} b={["Guided practice", "9 months", 9]} />;
    case "tip": return <Tip />;
    case "flags": return <Flags />;
    case "gauge-fraud": return <GaugePop live={live} title="This tip's risk" value={4.8} max={5} note="Example" tone="bad" verdict="Very high" />;
    case "orbit": return <Orbit />;
    case "sip": return <Sip />;
    case "cover": return <Cover />;
  }
}

function Candles() {
  const c = [
    [62, 40, 70, 34], [52, 58, 64, 46], [58, 46, 62, 40], [44, 52, 56, 38], [50, 36, 54, 30],
    [38, 44, 48, 32], [42, 30, 46, 24], [32, 36, 40, 26], [34, 22, 38, 18], [24, 16, 28, 12],
  ];
  return (
    <div className="hd-scr">
      <div className="hd-scr__k">Price action <i>· example</i></div>
      <div className="hd-scr__v">Higher lows</div>
      <svg className="hd-candles" viewBox="0 0 200 84" preserveAspectRatio="none">
        <path className="hd-draw hd-trend" d="M4 74 L196 18" pathLength={1} />
        {c.map(([o, cl, hi, lo], i) => {
          const up = cl < o;
          const x = 10 + i * 19;
          return (
            <g key={i} className={`hd-candle ${up ? "is-up" : "is-down"}`} style={{ "--i": i } as React.CSSProperties}>
              <line x1={x} x2={x} y1={lo} y2={hi} />
              <rect x={x - 4.5} y={Math.min(o, cl)} width="9" height={Math.max(3, Math.abs(o - cl))} rx="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Plan({ live }: { live: boolean }) {
  const rr = useCount(2, 1200, 650, live);
  return (
    <div className="hd-pop">
      <div className="hd-pop__head"><Letters text="Trade plan" step={30} /><span className="hd-tag">Example</span></div>
      {[["Entry", 46], ["Target", 82], ["Stop-loss", 28]].map(([k, w], i) => (
        <div className="hd-row" key={k as string} style={{ "--i": i } as React.CSSProperties}>
          <span>{k}</span><b style={{ "--w": `${w}%` } as React.CSSProperties} className={k === "Stop-loss" ? "is-bad" : ""} />
        </div>
      ))}
      <div className="hd-pop__foot">Risk : reward <b>1 : {rr.toFixed(1)}</b></div>
    </div>
  );
}

function Checklist({ items, title }: { items: string[]; title: string }) {
  return (
    <div className="hd-scr">
      <div className="hd-scr__k">{title}</div>
      <ul className="hd-check">
        {items.map((t, i) => (
          <li key={t} style={{ "--i": i } as React.CSSProperties}>
            <span className="hd-tick"><svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.2 2.2 4.8-4.8" pathLength={1} /></svg></span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Live() {
  return (
    <div className="hd-scr">
      <div className="hd-live">
        <span className="hd-live__badge"><i />Live</span>
        <span className="hd-live__who">Market session</span>
      </div>
      <div className="hd-live__stage">
        <span className="hd-live__av">Class</span>
        <div className="hd-wave">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</div>
      </div>
      <div className="hd-scr__k">Mentors explain each move as it happens</div>
    </div>
  );
}

function Doubt() {
  return (
    <div className="hd-scr hd-chat">
      <div className="hd-bubble is-me" style={{ "--i": 0 } as React.CSSProperties}>Why wait for the candle to close?</div>
      <div className="hd-typing" style={{ "--i": 1 } as React.CSSProperties}><i /><i /><i /></div>
      <div className="hd-pop hd-pop--sm" style={{ "--i": 2 } as React.CSSProperties}>
        <div className="hd-pop__head"><Letters text="Doubt answered in class" step={20} delay={900} /></div>
      </div>
    </div>
  );
}

function Timeline({ title, a, b }: { title: string; a: [string, string, number]; b: [string, string, number] }) {
  const total = a[2] + b[2];
  return (
    <div className="hd-pop">
      <div className="hd-pop__head"><Letters text={title} step={30} /></div>
      <div className="hd-tl">
        <span className="hd-tl__a" style={{ "--w": `${(a[2] / total) * 100}%` } as React.CSSProperties} />
        <span className="hd-tl__b" style={{ "--w": `${(b[2] / total) * 100}%` } as React.CSSProperties} />
      </div>
      <div className="hd-tl__keys">
        <span><i className="is-a" />{a[0]} <b>{a[1]}</b></span>
        <span><i className="is-b" />{b[0]} <b>{b[1]}</b></span>
      </div>
    </div>
  );
}

function Goals() {
  return (
    <div className="hd-scr">
      <div className="hd-scr__k">Your plan</div>
      {[["Goal", 70], ["Horizon", 45], ["Risk appetite", 30]].map(([k, v], i) => (
        <div className="hd-slider" key={k as string} style={{ "--i": i, "--v": `${v}%` } as React.CSSProperties}>
          <span>{k}</span>
          <b><i /></b>
        </div>
      ))}
    </div>
  );
}

function GaugePop({ live, title, value, max, unit = "", note, tone, verdict }: { live: boolean; title: string; value: number; max: number; unit?: string; note: string; tone: "ok" | "bad"; verdict: string }) {
  const v = useCount(value, 1500, 500, live);
  return (
    <div className={`hd-pop hd-gauge is-${tone}`}>
      <div>
        <div className="hd-pop__k"><Letters text={title} step={26} /></div>
        <div className="hd-pop__big"><Letters text={verdict} step={34} delay={420} /></div>
        <span className="hd-tag">{note}</span>
      </div>
      <div className="hd-gauge__dial">
        <svg viewBox="0 0 64 40">
          <path className="hd-gauge__track" d="M6 36a26 26 0 0 1 52 0" pathLength={1} />
          <path className="hd-gauge__arc" d="M6 36a26 26 0 0 1 52 0" pathLength={1} style={{ "--p": value / max } as React.CSSProperties} />
        </svg>
        <b>{v.toFixed(1)}{unit}</b>
      </div>
    </div>
  );
}

function Tip() {
  return (
    <div className="hd-scr hd-chat">
      <div className="hd-chat__from"><i />Unknown group <span>added you</span></div>
      <div className="hd-bubble" style={{ "--i": 0 } as React.CSSProperties}>
        <Letters text="Guaranteed 40% in 10 days. Join VIP now, only 3 seats left!" step={16} delay={300} />
      </div>
      <div className="hd-bubble hd-bubble--img" style={{ "--i": 2 } as React.CSSProperties}><span>Profit screenshot</span></div>
    </div>
  );
}

function Flags() {
  return (
    <div className="hd-flags">
      <div className="hd-pop">
        <div className="hd-pop__head">
          <span className="hd-flags__logo"><CardIcon k="shield" /></span>
          <span><Letters text="VIP tip group" step={30} /><small>3 red flags</small></span>
          <span className="hd-new">New</span>
        </div>
      </div>
      <ul>
        {["Guaranteed returns", "Pressure to act now", "Profits you can't verify"].map((t, i) => (
          <li key={t} style={{ "--i": i } as React.CSSProperties}><span>!</span>{t}</li>
        ))}
      </ul>
    </div>
  );
}

const ORBIT = ["Mutual funds", "SIP", "Advisory", "Insurance", "Pre-IPO", "Portfolio"];
function Orbit() {
  return (
    <div className="hd-orbit">
      <div className="hd-orbit__ring" />
      <div className="hd-orbit__core"><BrandMark tone="white" size={30} /></div>
      <div className="hd-orbit__spin">
        {ORBIT.map((t, i) => (
          <span key={t} className="hd-orbit__item" style={{ "--a": `${(360 / ORBIT.length) * i}deg` } as React.CSSProperties}>
            <b>{t}</b>
          </span>
        ))}
      </div>
    </div>
  );
}

function Sip() {
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  return (
    <div className="hd-scr">
      <div className="hd-scr__k">Monthly SIP <i>· illustration</i></div>
      <div className="hd-scr__v">Same date, every month</div>
      <div className="hd-sip">
        {months.map((m, i) => (
          <span key={i} style={{ "--i": i, "--h": `${30 + i * 5.6}%` } as React.CSSProperties}><b /><i>{m}</i></span>
        ))}
      </div>
    </div>
  );
}

function Cover() {
  return (
    <div className="hd-pop">
      <div className="hd-pop__head"><Letters text="Your cover" step={30} /></div>
      {["Life", "Health", "Medical emergencies"].map((t, i) => (
        <div className="hd-cover" key={t} style={{ "--i": i } as React.CSSProperties}>
          <span className="hd-tick"><svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.2 2.2 4.8-4.8" pathLength={1} /></svg></span>
          {t}
        </div>
      ))}
    </div>
  );
}

/* ---------- the card ---------- */

const POP: Scene[] = ["plan", "timeline4", "gauge-risk", "timeline12", "gauge-fraud", "flags", "cover"];
type Kind = "feed" | "pop" | "bare";
const kindOf = (sc: Scene): Kind => (POP.includes(sc) ? "pop" : sc === "orbit" ? "bare" : "feed");

/** a placeholder widget: the top of the next screen, peeking below the current one */
function Peek({ anim }: { anim: string }) {
  return (
    <div className={`hd-w hd-w--peek ${anim}`} aria-hidden>
      <i /><i /><i />
    </div>
  );
}

function DeckCard({ card, front, step: at, live }: { card: Card; front: boolean; step: number; live: boolean }) {
  const step = front ? at : 0;
  // keep the outgoing step for one transition so both can move together
  const [shown, setShown] = useState(step);
  const [prev, setPrev] = useState<number | null>(null);
  // how the current screen arrived; kept after the outgoing one is cleared so the entrance never replays
  const [from, setFrom] = useState<Kind | "first" | null>(live ? "first" : null);
  const [wasLive, setWasLive] = useState(live);
  if (live !== wasLive) {
    // a card coming to the front plays its first screen in; one going back stops
    setWasLive(live);
    setFrom(live ? "first" : null);
    setPrev(null);
    setShown(step);
  } else if (shown !== step) {
    setPrev(live ? shown : null);
    setFrom(live ? kindOf(card.steps[shown].scene) : null);
    setShown(step);
  }
  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 700);
    return () => window.clearTimeout(t);
  }, [prev]);

  const s = card.steps[step];
  const ks = kindOf(s.scene);
  const o = prev !== null ? card.steps[prev] : null;
  const ko = o ? kindOf(o.scene) : null;

  const feedOut = o && ko === "feed" ? (ks === "feed" ? "is-scroll-out" : "is-fade-out") : null;
  const feedIn = ks === "feed" ? (from === "feed" ? "is-scroll-in" : from ? "is-rise-in" : "") : null;
  const popOut = o && ko === "pop" ? (ks === "pop" ? "is-swap-out" : "is-pop-out") : null;
  const popIn = ks === "pop" ? (from === "pop" ? "is-swap-in" : from ? "is-pop-in" : "") : null;

  return (
    <>
      <div className="hd-main">
        <div className="hd-text">
          <div className="hd-label">
            <span className="hd-ic"><CardIcon k={card.icon} /></span>
            {card.label}
          </div>
          <h3><b>{card.bold}</b> {card.rest}</h3>
          <p>{card.body}</p>
        </div>
        <div className="hd-art" style={{ "--g1": card.glow[0], "--g2": card.glow[1] } as React.CSSProperties}>
          <div className="hd-cap">
            {o && <span className="hd-cap__line" key={`o${prev}`} aria-hidden><Letters text={o.caption} reverse step={9} className="hd-letters--off" /></span>}
            <span className="hd-cap__line" key={`i${step}`}>
              {live ? <Letters text={s.caption} step={24} delay={o ? 240 : 0} className="hd-letters--curl" /> : s.caption}
            </span>
          </div>
          <div className={`hd-phone is-${ks}`}>
            <div className="hd-feed">
              {feedOut && <div className={`hd-w ${feedOut}`} key={`fo${prev}`} aria-hidden><Screen scene={o!.scene} live={false} /></div>}
              {feedIn !== null && <div className={`hd-w ${feedIn}`} key={`fi${step}`}><Screen scene={s.scene} live={live} /></div>}
              {ks === "feed" && <Peek anim={from === "feed" ? "is-peek-scroll" : ""} key={`pk${step}`} />}
            </div>
            <div className="hd-popl">
              {popOut && <div className={`hd-popw ${popOut}`} key={`po${prev}`} aria-hidden><Screen scene={o!.scene} live={false} /></div>}
              {popIn && <div className={`hd-popw ${popIn}`} key={`pi${step}`}><Screen scene={s.scene} live={live} /></div>}
            </div>
            <div className="hd-barel">
              {o && ko === "bare" && <div className="hd-bare is-fade-out" key={`bo${prev}`} aria-hidden><Screen scene={o.scene} live={false} /></div>}
              {ks === "bare" && <div className={`hd-bare ${from ? "is-rise-in" : ""}`} key={`bi${step}`}><Screen scene={s.scene} live={live} /></div>}
            </div>
          </div>
        </div>
      </div>
      <div className="hd-stats">
        {card.stats.map(([v, k]) => (
          <div key={k}><b>{v}</b><span>{k}</span></div>
        ))}
      </div>
    </>
  );
}

export function HeroDeck() {
  const n = CARDS.length;
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(0);
  const [hold, setHold] = useState(false);
  const [still, setStill] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((i: number) => {
    setActive(((i % n) + n) % n);
    setStep(0);
  }, [n]);

  // the front card's sequence; at the end the deck turns (or loops while held)
  useEffect(() => {
    if (still || !onScreen) return;
    const t = window.setTimeout(() => {
      if (step < CARDS[active].steps.length - 1) setStep(step + 1);
      else if (hold) setStep(0);
      else go(active + 1);
    }, STEP_MS);
    return () => window.clearTimeout(t);
  }, [step, active, hold, still, onScreen, go]);

  return (
    <div
      ref={root}
      className="hd"
      role="region"
      aria-roledescription="carousel"
      aria-label="What Berij offers"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      {/* vertical motion blur for the feed scroll */}
      <svg className="hd-svg" aria-hidden focusable="false">
        <filter id="hd-mblur" x="-5%" y="-40%" width="110%" height="180%">
          <feGaussianBlur stdDeviation="0 7" />
        </filter>
      </svg>
      {CARDS.map((c, i) => {
        let d = i - active;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        const a = Math.abs(d);
        const front = d === 0;
        return (
          <article
            key={c.key}
            className={`hd-card ${front ? "is-front" : ""}`}
            style={{ "--d": d, "--a": a, zIndex: 10 - a } as React.CSSProperties}
            aria-hidden={!front}
            inert={!front}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${c.label}`}
          >
            <DeckCard card={c} front={front} step={step} live={front && !still} />
          </article>
        );
      })}
      {/* the visible edges of the cards behind are buttons that bring them forward */}
      <button type="button" className="hd-edge hd-edge--l" onClick={() => go(active - 1)} aria-label="Previous card" />
      <button type="button" className="hd-edge hd-edge--r" onClick={() => go(active + 1)} aria-label="Next card" />
    </div>
  );
}
