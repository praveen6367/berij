"use client";

import { SceneArt } from "./iso-art";
import { useState } from "react";
import type { IconKey } from "@/content/site";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
/** compact rupees: ₹1.2 Cr, ₹45.6 L */
const short = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} L` : inr(n));
/** SIP future value, monthly compounding, paid at the start of each month */
const sip = (amt: number, rate: number, yrs: number) => {
  const i = rate / 100 / 12, n = yrs * 12;
  return amt * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
};

const QS: { k: string; q: string; hint: string; icon: IconKey }[] = [
  { k: "sip", q: "What could a monthly SIP add up to?", hint: "SIP calculator", icon: "pie" },
  { k: "lumpsum", q: "What could a one-time amount grow to?", hint: "Lumpsum calculator", icon: "chart" },
  { k: "position", q: "How many shares should this trade be?", hint: "Position size", icon: "shield" },
];

/** Hero side: start from the question, land on the right calculator. */
export function QuestionPicker() {
  const go = (k: string) => {
    history.replaceState(null, "", `#calc-${k}`);
    window.dispatchEvent(new CustomEvent("bj-calc", { detail: k }));
  };
  return (
    <div className="tq">
      <span className="tq-head">What do you want to work out?</span>
      {QS.map((x, i) => (
        <a key={x.k} href={`#calc-${x.k}`} className="tq-row" style={{ "--i": i } as React.CSSProperties} onClick={(e) => { e.preventDefault(); go(x.k); }}>
          <span className="tq-art" aria-hidden><SceneArt k={x.icon} /></span>
          <span className="tq-t"><b>{x.q}</b><span>{x.hint}</span></span>
          <span className="tq-go" aria-hidden>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 3v10M4 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </a>
      ))}
    </div>
  );
}

function Bar({ label, value, max, sub, tone = "g" }: { label: string; value: number; max: number; sub?: string; tone?: "g" | "l" | "r" }) {
  return (
    <div className={`tl-bar tl-bar--${tone}`}>
      <div className="tl-bar__top"><span>{label}</span><b>{short(value)}</b></div>
      <div className="tl-bar__track"><i style={{ "--w": `${Math.max(2, (value / max) * 100)}%` } as React.CSSProperties} /></div>
      {sub && <small>{sub}</small>}
    </div>
  );
}

/** The three lessons, each worked out live rather than described. */
export function Lessons() {
  const [start, setStart] = useState(25);
  const [losses, setLosses] = useState(5);
  // lesson 1: same ₹5,000 a month, to age 60, starting at two ages
  const early = sip(5000, 10, 60 - start), late = sip(5000, 10, 60 - (start + 10));
  // lesson 2: same SIP, three assumed rates
  const rates = [8, 10, 12].map((r) => ({ r, v: sip(5000, r, 20) }));
  // lesson 3: ₹1,00,000 after a losing streak, two ways of sizing
  const careful = 100000 * Math.pow(0.99, losses), bold = 100000 * Math.pow(0.9, losses);
  return (
    <div className="tl" data-reveal="stagger">
      <article className="tl-card">
        <span className="tl-n">01</span>
        <h3>Time does the heavy lifting</h3>
        <p>₹5,000 a month at an assumed 10% a year, until age 60. Same habit, started ten years apart.</p>
        <div className="tl-ctrl" role="group" aria-label="Starting age">
          {[22, 25, 30].map((a) => (
            <button key={a} type="button" aria-pressed={start === a} className={start === a ? "is-on" : ""} onClick={() => setStart(a)}>Start at {a}</button>
          ))}
        </div>
        <div className="tl-bars">
          <Bar label={`From ${start}`} value={early} max={early} sub={`${inr(5000 * 12 * (60 - start))} put in`} />
          <Bar label={`From ${start + 10}`} value={late} max={early} tone="l" sub={`${inr(5000 * 12 * (50 - start))} put in`} />
        </div>
        <p className="tl-take">Ten extra years puts in {short(5000 * 120)} more, and the illustrated result is about {(early / late).toFixed(1)}× larger.</p>
      </article>

      <article className="tl-card">
        <span className="tl-n">02</span>
        <h3>Rates are assumptions</h3>
        <p>The same ₹5,000 a month for 20 years. Only the assumed yearly return changes.</p>
        <div className="tl-bars tl-bars--3">
          {rates.map((x) => <Bar key={x.r} label={`At ${x.r}%`} value={x.v} max={rates[2].v} tone={x.r === 10 ? "g" : "l"} />)}
        </div>
        <p className="tl-take">Four points of difference moves the result by about {short(rates[2].v - rates[0].v)}. Real returns are never fixed, and can be negative.</p>
      </article>

      <article className="tl-card tl-card--ink">
        <span className="tl-n">03</span>
        <h3>Size by the loss, not the hope</h3>
        <p>Two traders start with ₹1,00,000 and lose several trades in a row. One risks 1% a trade, the other 10%.</p>
        <div className="tl-step">
          <button type="button" aria-label="Fewer losing trades" onClick={() => setLosses((n) => Math.max(1, n - 1))} disabled={losses <= 1}>−</button>
          <span aria-live="polite"><b>{losses}</b> losing trade{losses > 1 ? "s" : ""} in a row</span>
          <button type="button" aria-label="More losing trades" onClick={() => setLosses((n) => Math.min(10, n + 1))} disabled={losses >= 10}>+</button>
        </div>
        <div className="tl-bars">
          <Bar label="Risking 1%" value={careful} max={100000} sub={`${inr(100000 - careful)} lost`} />
          <Bar label="Risking 10%" value={bold} max={100000} tone="r" sub={`${inr(100000 - bold)} lost`} />
        </div>
        <p className="tl-take">To get back to ₹1,00,000, the 10% trader now needs a {Math.round((100000 / bold - 1) * 100)}% gain. The 1% trader needs {Math.round((100000 / careful - 1) * 100)}%.</p>
      </article>
    </div>
  );
}
