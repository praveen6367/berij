"use client";

import { SceneArt } from "./iso-art";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SERVICES, type IconKey } from "@/content/site";
import { MiniArt } from "./mini-art";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const short = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} L` : inr(n));

function Shell({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="sg">
      <span className="sg-head">{title}</span>
      <div className="sg-body">{children}</div>
      {note && <span className="sg-note">{note}</span>}
    </div>
  );
}

/* advisory: the questions the first conversation starts with */
const QUESTIONS = ["What is the money for?", "When will you need it?", "How would you feel if it fell for a while?", "What do you already hold?"];
function Advisory() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % QUESTIONS.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <Shell title="Where we start" note="Questions about you come before any product.">
      <ol className="sg-q">
        {QUESTIONS.map((q, j) => (
          <li key={q} className={j === i ? "is-on" : j < i ? "is-done" : ""}>
            <button type="button" onClick={() => setI(j)}><span>{j + 1}</span>{q}</button>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

/* mutual funds: a tiny SIP illustration */
function Funds() {
  const [amt, setAmt] = useState(5000);
  const i = 0.1 / 12, n = 120;
  const v = amt * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  const put = amt * n;
  return (
    <Shell title="A monthly SIP, illustrated" note="10 years at an assumed 10% a year. Not a forecast; returns vary and can be negative.">
      <div className="sg-sip">
        <label htmlFor="sg-amt">Monthly investment <b>{inr(amt)}</b></label>
        <input id="sg-amt" type="range" min={500} max={50000} step={500} value={amt} onChange={(e) => setAmt(Number(e.target.value))} style={{ "--p": `${((amt - 500) / 49500) * 100}%` } as React.CSSProperties} />
        <div className="sg-sip__out">
          <span><small>You put in</small>{short(put)}</span>
          <span className="is-big"><small>Could grow to</small>{short(v)}</span>
        </div>
        <div className="sg-sip__bar" aria-hidden><i style={{ width: `${(put / v) * 100}%` }} /></div>
        <Link href="/tools#calc-sip" className="sg-link">Open the full calculator →</Link>
      </div>
    </Shell>
  );
}

/* insurance: who depends on you, and which covers that points to */
const DEPS = ["Spouse", "Children", "Parents", "A home loan", "Just me"];
function Insurance() {
  const [on, setOn] = useState<string[]>(["Spouse", "Children"]);
  const toggle = (d: string) => setOn((o) => (d === "Just me" ? ["Just me"] : o.includes(d) ? o.filter((x) => x !== d) : [...o.filter((x) => x !== "Just me"), d]));
  const life = on.some((d) => d !== "Just me");
  const covers = [
    { k: "Health cover", why: "A hospital bill shouldn't become a setback.", on: true },
    { k: "Life cover", why: life ? "Someone relies on your income or shares a loan with you." : "Usually matters once someone depends on your income.", on: life },
    { k: "Medical emergencies", why: "Planning for the costs no one plans for.", on: true },
  ];
  return (
    <Shell title="Who depends on you?" note="A starting point for the conversation, not a recommendation.">
      <div className="sg-deps" role="group" aria-label="Who depends on you">
        {DEPS.map((d) => <button key={d} type="button" aria-pressed={on.includes(d)} className={on.includes(d) ? "is-on" : ""} onClick={() => toggle(d)}>{d}</button>)}
      </div>
      <ul className="sg-covers">
        {covers.map((c) => (
          <li key={c.k} className={c.on ? "is-on" : ""}><b>{c.k}</b><span>{c.why}</span></li>
        ))}
      </ul>
    </Shell>
  );
}

/* unlisted: listed vs unlisted, side by side */
const ROWS = [
  { k: "Where it trades", a: "On a stock exchange", b: "Privately, between a buyer and a seller" },
  { k: "Selling it", a: "Usually quick, in market hours", b: "Can take time; you need a buyer" },
  { k: "Price", a: "Visible live", b: "Not published continuously" },
  { k: "Public information", a: "Regular disclosures", b: "Often limited" },
  { k: "Lock-in", a: "None on a normal trade", b: "Possible, especially around an IPO" },
];
function Unlisted() {
  const [u, setU] = useState(true);
  return (
    <Shell title="How unlisted shares differ" note="General differences. Every company and deal needs checking on its own.">
      <div className="sg-seg" role="group" aria-label="Compare">
        <button type="button" aria-pressed={!u} className={!u ? "is-on" : ""} onClick={() => setU(false)}>Listed share</button>
        <button type="button" aria-pressed={u} className={u ? "is-on" : ""} onClick={() => setU(true)}>Unlisted share</button>
        <i className="sg-seg__pill" style={{ translate: u ? "100% 0" : "0 0" }} aria-hidden />
      </div>
      <dl className="sg-cmp">
        {ROWS.map((r) => (
          <div key={r.k}><dt>{r.k}</dt><dd key={`${r.k}${u}`} className={u ? "is-u" : ""}>{u ? r.b : r.a}</dd></div>
        ))}
      </dl>
    </Shell>
  );
}

/* live: is the market open right now (NSE equity, IST) */
const OPEN = 9 * 60 + 15, PRE = 9 * 60, CLOSE = 15 * 60 + 30;
function Live() {
  const [now, setNow] = useState<{ m: number; day: number; t: string } | null>(null);
  useEffect(() => {
    const tick = () => {
      const d = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000);
      setNow({ m: d.getHours() * 60 + d.getMinutes(), day: d.getDay(), t: d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false }) });
    };
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  const weekday = now ? now.day > 0 && now.day < 6 : false;
  const state = !now ? "…" : !weekday ? "Closed for the weekend" : now.m < PRE ? "Opens at 09:00 (pre-open)" : now.m < OPEN ? "Pre-open session" : now.m < CLOSE ? "Market is open" : "Closed for the day";
  const open = !!now && weekday && now.m >= OPEN && now.m < CLOSE;
  const pos = now && weekday ? Math.min(1, Math.max(0, (now.m - PRE) / (CLOSE - PRE))) : null;
  return (
    <Shell title="The market, right now" note="NSE equity hours, Monday to Friday, excluding exchange holidays.">
      <div className="sg-clock">
        <span className={`sg-clock__state${open ? " is-open" : ""}`}><i aria-hidden />{state}</span>
        <b>{now ? now.t : "--:--"} <small>IST</small></b>
      </div>
      <div className="sg-day" aria-hidden>
        <div className="sg-day__track">
          <span className="sg-day__pre" style={{ width: `${((OPEN - PRE) / (CLOSE - PRE)) * 100}%` }} />
          {pos !== null && <span className="sg-day__now" style={{ left: `${pos * 100}%` }} />}
        </div>
        <div className="sg-day__lbl"><span>09:00</span><span>09:15 open</span><span>15:30 close</span></div>
      </div>
    </Shell>
  );
}

const MAP: Record<string, () => React.ReactElement> = { advisory: Advisory, funds: Funds, insurance: Insurance, unlisted: Unlisted, live: Live };
export function ServiceGlance({ k }: { k: string }) {
  const C = MAP[k];
  return C ? <C /> : null;
}

/** End of page: the next service as a big card, the rest as small links. */
export function NextService({ k }: { k: string }) {
  const i = SERVICES.findIndex((s) => s.key === k);
  const next = SERVICES[(i + 1) % SERVICES.length];
  const rest = SERVICES.filter((s) => s.key !== k && s.key !== next.key);
  return (
    <div className="nx" data-reveal>
      <Link href={`/services/${next.slug}`} className="nx-big">
        <span className="nx-big__t">
          <small>Next service</small>
          <b>{next.name}</b>
          <span>{next.forWho}</span>
        </span>
        <span className="nx-big__art" aria-hidden><SceneArt k={next.icon as IconKey} /></span>
        <span className="nx-big__go" aria-hidden>→</span>
      </Link>
      <div className="nx-rest">
        {rest.map((s) => (
          <Link key={s.key} href={`/services/${s.slug}`}>
            <span className="nx-rest__ic" aria-hidden><MiniArt k={s.icon as IconKey} /></span>
            {s.name}
          </Link>
        ))}
        <Link href="/services" className="nx-all">All services</Link>
      </div>
    </div>
  );
}
