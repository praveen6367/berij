"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

type FieldProps = { id: string; label: string; value: number; min: number; max: number; step: number; fmt: (n: number) => string; onChange: (n: number) => void };

function Field({ id, label, value, min, max, step, fmt, onChange }: FieldProps) {
  const p = ((value - min) / (max - min)) * 100;
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    const n = Number(draft.replace(/[^0-9.]/g, ""));
    if (draft.trim() && Number.isFinite(n)) onChange(Math.min(max, Math.max(min, Math.round(n / step) * step)));
    setDraft(null);
  };
  return (
    <div className="bp-field">
      <div className="bp-field__top">
        <label htmlFor={id}>{label}</label>
        <input
          className="bp-field__val"
          aria-label={`${label}, type a value`}
          inputMode="decimal"
          value={draft ?? fmt(value)}
          onFocus={(e) => { setDraft(String(value)); requestAnimationFrame(() => e.target.select()); }}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => { if (e.key === "Enter") { commit(); (e.target as HTMLInputElement).blur(); } if (e.key === "Escape") { setDraft(null); (e.target as HTMLInputElement).blur(); } }}
          size={Math.max(4, fmt(value).length)}
        />
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} style={{ "--p": `${p}%` } as React.CSSProperties} />
      <div className="bp-field__ends" aria-hidden><span>{fmt(min)}</span><span>{fmt(max)}</span></div>
    </div>
  );
}

type Pt = { y: number; inv: number; val: number };

/** eases the shown number toward the real one, so results roll rather than jump */
function useRoll(target: number) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    let raf = 0;
    const from = cur.current, t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - k, 3);
      cur.current = from + (target - from) * e;
      setV(cur.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/** year-by-year bars: what you put in, and what it grew to */
function Bars({ pts }: { pts: Pt[] }) {
  const [hi, setHi] = useState<number | null>(null);
  const max = Math.max(...pts.map((p) => p.val), 1);
  const show = hi ?? pts.length - 1;
  const p = pts[show];
  return (
    <div className="bp-bars" onMouseLeave={() => setHi(null)}>
      <div className="bp-bars__tip" style={{ "--x": `${((show + 0.5) / pts.length) * 100}%` } as React.CSSProperties}>
        <b>Year {p.y}</b>{inr(p.val)}
      </div>
      <div className="bp-bars__plot">
        {pts.map((q, i) => (
          <button
            key={q.y}
            type="button"
            tabIndex={-1}
            aria-hidden
            className={`bp-bars__col ${i === show ? "is-on" : ""}`}
            onMouseEnter={() => setHi(i)}
            style={{ "--h": `${(q.val / max) * 100}%`, "--g": `${q.val > 0 ? (1 - q.inv / q.val) * 100 : 0}%`, "--i": i } as React.CSSProperties}
          >
            <i />
          </button>
        ))}
      </div>
      <div className="bp-bars__axis"><span>Year 1</span><span>Year {pts.length}</span></div>
    </div>
  );
}

function Sip() {
  const [amt, setAmt] = useState(5000);
  const [rate, setRate] = useState(10);
  const [yrs, setYrs] = useState(10);
  const i = rate / 100 / 12, n = yrs * 12;
  const value = i === 0 ? amt * n : amt * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  const invested = amt * n;
  const pts: Pt[] = Array.from({ length: yrs }, (_, k) => {
    const m = (k + 1) * 12;
    return { y: k + 1, inv: amt * m, val: i === 0 ? amt * m : amt * ((Math.pow(1 + i, m) - 1) / i) * (1 + i) };
  });
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>See how a fixed monthly investment could grow at a rate you choose.</p>
        <Field id="sip-a" label="Monthly investment" value={amt} min={500} max={100000} step={500} fmt={inr} onChange={setAmt} />
        <Field id="sip-r" label="Expected yearly return" value={rate} min={1} max={20} step={0.5} fmt={(n) => `${n}%`} onChange={setRate} />
        <Field id="sip-y" label="Time period" value={yrs} min={1} max={30} step={1} fmt={(n) => `${n} yrs`} onChange={setYrs} />
      </div>
      <Result value={value} invested={invested} pts={pts} />
    </div>
  );
}

function Lumpsum() {
  const [amt, setAmt] = useState(100000);
  const [rate, setRate] = useState(10);
  const [yrs, setYrs] = useState(10);
  const value = amt * Math.pow(1 + rate / 100, yrs);
  const pts: Pt[] = Array.from({ length: yrs }, (_, k) => ({ y: k + 1, inv: amt, val: amt * Math.pow(1 + rate / 100, k + 1) }));
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>See how a one-time investment could grow at a rate you choose.</p>
        <Field id="ls-a" label="Amount invested" value={amt} min={5000} max={5000000} step={5000} fmt={inr} onChange={setAmt} />
        <Field id="ls-r" label="Expected yearly return" value={rate} min={1} max={20} step={0.5} fmt={(n) => `${n}%`} onChange={setRate} />
        <Field id="ls-y" label="Time period" value={yrs} min={1} max={30} step={1} fmt={(n) => `${n} yrs`} onChange={setYrs} />
      </div>
      <Result value={value} invested={amt} pts={pts} />
    </div>
  );
}

function Result({ value, invested, pts }: { value: number; invested: number; pts: Pt[] }) {
  const shown = useRoll(value);
  const gain = Math.max(0, value - invested);
  return (
    <div className="bp-calc__out" aria-live="polite">
      <div className="bp-calc__big"><small>Estimated value</small>{inr(shown)}</div>
      <div className="bp-legend">
        <span><i style={{ background: "#d7f36b" }} />Invested <b>{inr(invested)}</b></span>
        <span><i style={{ background: "#2fbc3f" }} />Estimated gain <b>{inr(gain)}</b></span>
      </div>
      <Bars pts={pts} />
      <p className="bp-calc__note">An illustration at a constant rate, not a forecast. Real returns vary and can be negative. Mutual fund investments are subject to market risks.</p>
    </div>
  );
}

function Position() {
  const [cap, setCap] = useState(100000);
  const [risk, setRisk] = useState(1);
  const [entry, setEntry] = useState(500);
  const [stop, setStop] = useState(480);
  const perShare = Math.max(0, entry - stop);
  const riskAmt = (cap * risk) / 100;
  const qty = perShare > 0 ? Math.floor(riskAmt / perShare) : 0;
  const cost = qty * entry;
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>Size a trade by the loss you can accept, not by how much you want to buy.</p>
        <Field id="ps-c" label="Trading capital" value={cap} min={10000} max={2000000} step={10000} fmt={inr} onChange={setCap} />
        <Field id="ps-r" label="Risk per trade" value={risk} min={0.25} max={5} step={0.25} fmt={(n) => `${n}%`} onChange={setRisk} />
        <Field id="ps-e" label="Entry price" value={entry} min={10} max={5000} step={5} fmt={inr} onChange={(v) => { setEntry(v); if (stop >= v) setStop(Math.max(1, v - 5)); }} />
        <Field id="ps-s" label="Stop-loss price" value={stop} min={1} max={Math.max(2, entry - 1)} step={1} fmt={inr} onChange={setStop} />
      </div>
      <div className="bp-calc__out" aria-live="polite">
        <div className="bp-calc__big"><small>Position size</small>{qty.toLocaleString("en-IN")} shares</div>
        <div className="bp-ladder" aria-hidden>
          <div className="bp-ladder__track">
            <span className="bp-ladder__zone" style={{ "--a": `${Math.min(100, (cost / Math.max(cap, 1)) * 100)}%` } as React.CSSProperties} />
          </div>
          <div className="bp-ladder__lbl"><span>Capital used</span><b>{cap ? Math.min(999, (cost / cap) * 100).toFixed(1) : 0}%</b></div>
          <div className="bp-ladder__risk">{Array.from({ length: 20 }, (_, k) => <i key={k} className={k < Math.round(risk * 4) ? "is-on" : ""} />)}</div>
          <div className="bp-ladder__lbl"><span>Risk per trade</span><b>{risk}% of capital</b></div>
        </div>
        <div className="bp-calc__rows">
          <div>Most you&apos;d lose on this trade<b>{inr(qty * perShare)}</b></div>
          <div>Risk per share<b>{inr(perShare)}</b></div>
          <div>Capital needed<b>{inr(cost)}</b></div>
        </div>
        <p className="bp-calc__note">{cost > cap ? "This position needs more than your capital. Lower the risk per trade, or skip this one." : "Losses can exceed this if the price gaps past your stop. For learning only, not advice."}</p>
      </div>
    </div>
  );
}

const TABS = [
  { k: "sip", label: "SIP calculator", short: "SIP", C: Sip },
  { k: "lumpsum", label: "Lumpsum calculator", short: "Lumpsum", C: Lumpsum },
  { k: "position", label: "Position size", short: "Position size", C: Position },
];

/** Three calculators behind a tab strip with a sliding pill. */
export function Calculators() {
  const [tab, setTab] = useState("sip");
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const b = bar.current?.querySelector<HTMLElement>(`[data-k="${tab}"]`);
      if (b) setPill({ x: b.offsetLeft, w: b.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [tab]);
  useEffect(() => {
    const open = (k: string) => {
      if (!TABS.some((t) => t.k === k)) return;
      setTab(k);
      const el = bar.current;
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: "smooth" });
    };
    const fromHash = () => { const m = location.hash.match(/^#calc-(\w+)/); if (m) open(m[1]); };
    const onPick = (e: Event) => open((e as CustomEvent<string>).detail);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("bj-calc", onPick);
    return () => { window.removeEventListener("hashchange", fromHash); window.removeEventListener("bj-calc", onPick); };
  }, []);
  const Active = TABS.find((t) => t.k === tab)!.C;
  return (
    <div data-reveal>
      <div ref={bar} className="bp-tabs" role="tablist" aria-label="Calculators">
        <span className="bp-tabs__pill" style={{ translate: `${pill.x}px 0`, width: pill.w }} aria-hidden />
        {TABS.map((t) => (
          <button key={t.k} data-k={t.k} type="button" role="tab" aria-selected={tab === t.k} className={tab === t.k ? "is-on" : ""} onClick={() => setTab(t.k)}><span className="bp-tabs__l">{t.label}</span><span className="bp-tabs__s" aria-hidden>{t.short}</span></button>
        ))}
      </div>
      <div role="tabpanel" key={tab} style={{ animation: "bp-fade 700ms cubic-bezier(0.16,1,0.3,1) both" }}>
        <Active />
      </div>
    </div>
  );
}
