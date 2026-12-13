"use client";

import { IsoArt } from "./iso-art";
import { useState } from "react";
import { socials } from "@/content/berij";
import { MARKS } from "@/content/social-icons";

type Key = (typeof socials)[number]["key"];
const COLOR: Record<Key, string> = { telegram: "#229ed9", youtube: "#ff0033", instagram: "#e1306c", linkedin: "#0a66c2", facebook: "#0866ff", whatsapp: "#25d366" };
const S = (k: Key) => socials.find((s) => s.key === k)!;

/** Illustrative previews only: shapes, not real posts. */
function Preview({ k }: { k: Key }) {
  switch (k) {
    case "youtube":
      return (
        <span className="ct-yt">
          <IsoArt kind="video" />
        </span>
      );
    case "telegram":
      return (
        <span className="ct-tg">
          {[78, 56, 88].map((w, i) => <span key={i} className="ct-bubble" style={{ "--w": `${w}%`, "--i": i } as React.CSSProperties}><i /><i /></span>)}
        </span>
      );
    case "instagram":
      return <span className="ct-ig">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</span>;
    case "whatsapp":
      return (
        <span className="ct-wa">
          <span className="ct-wa__me">Hi Berij, I have a question</span>
          <span className="ct-wa__typing"><i /><i /><i /></span>
        </span>
      );
    case "linkedin":
    case "facebook":
      return (
        <span className="ct-post">
          <span className="ct-post__head"><span className="ct-post__av" /><span><i /><i /></span></span>
          <span className="ct-post__img" />
          <span className="ct-post__lines"><i /><i /></span>
        </span>
      );
  }
}

/** Six platform tiles, each with a small moving preview of what you'll find there. */
export function ChannelTiles() {
  const order: Key[] = ["youtube", "telegram", "instagram", "whatsapp", "linkedin", "facebook"];
  return (
    <div className="ct" data-reveal="stagger">
      {order.map((k) => {
        const s = S(k);
        return (
          <a key={k} href={s.href} target="_blank" rel="noopener noreferrer" className={`ct-tile ct-tile--${k}`} style={{ "--c": COLOR[k] } as React.CSSProperties}>
            <span className="ct-tile__pv" aria-hidden><Preview k={k} /></span>
            <span className="ct-tile__foot">
              <span className="ct-tile__ic"><svg viewBox="0 0 24 24" aria-hidden><path d={MARKS[k].d} /></svg></span>
              <span className="ct-tile__txt"><b>{s.label}</b><span>{s.line}</span></span>
              <span className="ct-tile__go" aria-hidden>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}

const NEEDS: { q: string; k: Key; why: string }[] = [
  { q: "Know what the market is doing", k: "telegram", why: "Real-time market updates and stock insights, straight to your phone." },
  { q: "Understand a concept properly", k: "youtube", why: "Longer lessons, market analysis and strategy breakdowns from Rutuja Desai." },
  { q: "Learn in two minutes a day", k: "instagram", why: "Quick market reads and bite-sized lessons between everything else." },
  { q: "Ask the team something", k: "whatsapp", why: "Talk to the team directly about courses, services or where to start." },
  { q: "Follow Berij as a company", k: "linkedin", why: "Company news, insights and industry updates." },
];

/** "Where should I start?": pick what you want, get one channel. */
export function ChannelPicker() {
  const [n, setN] = useState(0);
  const need = NEEDS[n], s = S(need.k);
  return (
    <div className="cp" data-reveal>
      <div className="cp-q" role="radiogroup" aria-label="What do you want right now?">
        {NEEDS.map((x, i) => (
          <button key={x.q} type="button" role="radio" aria-checked={i === n} className={i === n ? "is-on" : ""} onClick={() => setN(i)}>
            <span className="cp-dot" aria-hidden />{x.q}
          </button>
        ))}
      </div>
      <div className="cp-a" style={{ "--c": COLOR[need.k] } as React.CSSProperties} aria-live="polite">
        <span className="cp-a__glow" aria-hidden />
        <span className="cp-a__ic" key={need.k}><svg viewBox="0 0 24 24" aria-hidden><path d={MARKS[need.k].d} /></svg></span>
        <span className="cp-a__lbl">Start with</span>
        <b key={`b${need.k}`}>{s.label}</b>
        <p>{need.why}</p>
        <a className="bj-btn" href={s.href} target="_blank" rel="noopener noreferrer">Open {s.label}</a>
      </div>
    </div>
  );
}
