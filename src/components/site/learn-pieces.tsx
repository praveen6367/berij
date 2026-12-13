"use client";

import { SceneArt } from "./iso-art";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/content/articles";
import type { IconKey } from "@/content/site";
import { MiniArt } from "./mini-art";

/** Hero side: three beginner guides, to be read in order. */
export function ReadingPath({ posts }: { posts: Article[] }) {
  return (
    <div className="rp">
      <div className="rp-head">
        <span className="rp-head__ic" aria-hidden><MiniArt k="book" /></span>
        <span><b>New to the market?</b>Read these three, in this order.</span>
      </div>
      <ol className="rp-list">
        {posts.map((p, i) => (
          <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
            <Link href={`/learn/${p.slug}`}>
              <span className="rp-n">{i + 1}</span>
              <span className="rp-t"><b>{p.title}</b><span>{p.tag} · {p.mins} min read</span></span>
              <span className="rp-go" aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ol>
      <span className="rp-foot">About {posts.reduce((a, p) => a + p.mins, 0)} minutes in all</span>
    </div>
  );
}

const FLAGS = [
  { k: "guarantee", t: "It promises guaranteed or fixed returns" },
  { k: "rush", t: "It says to act now, before the price runs away" },
  { k: "reason", t: "There's no reasoning, or you're told not to question it" },
  { k: "account", t: "It asks you to pay a personal account or a new app" },
  { k: "screens", t: "It shows profit screenshots you can't verify" },
  { k: "group", t: "An unknown group added you and posts “calls”" },
];

/** Got a tip? Tick what applies and see how it reads. A learning aid, not a verdict. */
export function TipCheck() {
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const level = n === 0 ? 0 : n <= 1 ? 1 : n <= 2 ? 2 : 3;
  const verdict = [
    { t: "Nothing ticked yet", b: "Even a clean-looking tip deserves one question: why? If nobody can tell you, you have a rumour, not an idea." },
    { t: "Slow down", b: "One red flag is enough to stop and check. Look for the reasoning, and check that whoever is advising you is properly registered." },
    { t: "This looks wrong", b: "Two red flags together is the usual shape of a market fraud. Don't send money, don't share OTPs, and ask someone you trust." },
    { t: "Walk away", b: "This matches the script most market frauds follow. Don't act on it, don't pay into anything, and warn whoever sent it to you." },
  ][level];
  const toggle = (k: string) => setOn((o) => (o.includes(k) ? o.filter((x) => x !== k) : [...o, k]));
  return (
    <div data-reveal>
    <div className={`tc tc--${level}`}>
      <div className="tc-flags" role="group" aria-label="Red flags">
        {FLAGS.map((f) => (
          <button key={f.k} type="button" aria-pressed={on.includes(f.k)} className={on.includes(f.k) ? "is-on" : ""} onClick={() => toggle(f.k)}>
            <span className="tc-box" aria-hidden />{f.t}
          </button>
        ))}
      </div>
      <div className="tc-out" aria-live="polite">
        <div className="tc-meter" aria-hidden>{FLAGS.map((f, i) => <i key={f.k} className={i < n ? "is-on" : ""} />)}</div>
        <span className="tc-count">{n} of {FLAGS.length} red flags</span>
        <b key={verdict.t}>{verdict.t}</b>
        <p>{verdict.b}</p>
        <div className="tc-acts">
          <Link className="bj-btn bj-btn--sm" href="/learn/spot-a-bad-tip">Read the full guide</Link>
          {n > 0 && <button type="button" className="tc-reset" onClick={() => setOn([])}>Start again</button>}
        </div>
        <span className="tc-note">A learning aid, not advice. When in doubt, don&apos;t act.</span>
      </div>
    </div>
    </div>
  );
}

const TERMS: { t: string; k: IconKey; d: string; more?: { href: string; label: string } }[] = [
  { t: "Share", k: "grid", d: "A unit of ownership in a company. Own a share and you own a small part of the business, including its risks." },
  { t: "Index", k: "chart", d: "A basket of stocks tracked together to show how part of the market is moving. The Nifty 50 follows 50 large companies on the NSE; the Sensex follows 30 on the BSE." },
  { t: "Candlestick", k: "chart", d: "A chart mark that shows four prices for a period: where it opened, its high, its low and where it closed.", more: { href: "/learn/reading-a-candlestick", label: "Read the candlestick guide" } },
  { t: "Stop-loss", k: "shield", d: "A price you decide in advance to exit at if a trade goes against you. A sharp gap in price can skip past it." },
  { t: "Position size", k: "calc", d: "How many shares you buy, worked out from the loss you're willing to accept, not from how much you want to own.", more: { href: "/tools", label: "Try the position-size calculator" } },
  { t: "SIP", k: "pie", d: "A Systematic Investment Plan: investing a fixed amount in a mutual fund at regular intervals, usually monthly.", more: { href: "/learn/sip-vs-lumpsum", label: "Read SIP or lumpsum?" } },
  { t: "NAV", k: "calc", d: "Net asset value: the value of one unit of a mutual fund, worked out at the end of each business day." },
  { t: "Diversification", k: "pie", d: "Spreading money across different holdings so that one going wrong doesn't sink everything." },
  { t: "Volatility", k: "live", d: "How much, and how quickly, a price moves up and down. Higher volatility means bigger swings both ways." },
  { t: "Demat account", k: "book", d: "The account that holds your shares in electronic form, alongside the trading account you use to buy and sell." },
  { t: "Unlisted share", k: "rocket", d: "A share in a company that isn't traded on a stock exchange. Usually harder to sell, with less public information.", more: { href: "/learn/unlisted-shares-explained", label: "Read the unlisted shares guide" } },
  { t: "Bull & bear", k: "spark", d: "A bull market is a long stretch of rising prices; a bear market is a long stretch of falling ones." },
];

/** Glossary: pick a term, read it in plain language. */
export function Glossary() {
  const [i, setI] = useState(0);
  const t = TERMS[i];
  return (
    <div className="gl" data-reveal>
      <div className="gl-terms" role="tablist" aria-label="Terms">
        {TERMS.map((x, j) => (
          <button key={x.t} type="button" role="tab" aria-selected={j === i} className={j === i ? "is-on" : ""} onClick={() => setI(j)} onMouseEnter={() => setI(j)}>{x.t}</button>
        ))}
      </div>
      <div className="gl-card" role="tabpanel" aria-live="polite">
        <span className="gl-card__art" key={`a${i}`} aria-hidden><SceneArt k={t.k} /></span>
        <span className="gl-card__n">{String(i + 1).padStart(2, "0")} / {TERMS.length}</span>
        <b key={t.t}>{t.t}</b>
        <p key={`d${i}`}>{t.d}</p>
        {t.more && <Link href={t.more.href} className="gl-card__more">{t.more.label} →</Link>}
      </div>
    </div>
  );
}
