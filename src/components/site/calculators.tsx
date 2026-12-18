"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as M from "./calc-math";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const pct = (n: number) => `${n}%`;
const yrs = (n: number) => `${n} yrs`;
const mons = (n: number) => `${n} mo`;
/** "₹1.2 Cr" / "₹45.6 L" for the large headline figures */
const big = (n: number) => (Math.abs(n) >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : Math.abs(n) >= 1e5 ? `₹${(n / 1e5).toFixed(2)} L` : inr(n));
const span = (m: number) => { const y = Math.floor(m / 12), r = m % 12; return [y ? `${y} yr${y > 1 ? "s" : ""}` : "", r ? `${r} mo` : ""].filter(Boolean).join(" ") || "now"; };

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
  const [rate, setRate] = useState(12);
  const [y, setY] = useState(10);
  const r = M.sip(amt, rate, y);
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>A fixed amount every month, compounding monthly at a rate you choose.</p>
        <Field id="sip-a" label="Monthly investment" value={amt} min={500} max={200000} step={500} fmt={inr} onChange={setAmt} />
        <Field id="sip-r" label="Expected yearly return" value={rate} min={1} max={20} step={0.5} fmt={pct} onChange={setRate} />
        <Field id="sip-y" label="Time period" value={y} min={1} max={40} step={1} fmt={yrs} onChange={setY} />
      </div>
      <Result value={r.value} invested={r.invested} pts={r.pts} />
    </div>
  );
}

function StepUp() {
  const [amt, setAmt] = useState(5000);
  const [step, setStep] = useState(10);
  const [rate, setRate] = useState(12);
  const [y, setY] = useState(10);
  const r = M.stepUpSip(amt, step, rate, y);
  const flat = M.sip(amt, rate, y).value;
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>Raise your SIP once a year, usually with your income. Each year&apos;s amount is the last year&apos;s plus the step-up.</p>
        <Field id="su-a" label="Starting monthly SIP" value={amt} min={500} max={200000} step={500} fmt={inr} onChange={setAmt} />
        <Field id="su-s" label="Yearly step-up" value={step} min={0} max={30} step={1} fmt={pct} onChange={setStep} />
        <Field id="su-r" label="Expected yearly return" value={rate} min={1} max={20} step={0.5} fmt={pct} onChange={setRate} />
        <Field id="su-y" label="Time period" value={y} min={1} max={40} step={1} fmt={yrs} onChange={setY} />
      </div>
      <Result value={r.value} invested={r.invested} pts={r.pts} rows={[["SIP in the final year", `${inr(r.lastMonthly)} / month`], ["Without the step-up", inr(flat)], ["Extra from stepping up", inr(r.value - flat)]]} />
    </div>
  );
}

function Lumpsum() {
  const [amt, setAmt] = useState(100000);
  const [rate, setRate] = useState(12);
  const [y, setY] = useState(10);
  const r = M.lumpsum(amt, rate, y);
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>A one-time investment, compounding yearly at a rate you choose.</p>
        <Field id="ls-a" label="Amount invested" value={amt} min={5000} max={10000000} step={5000} fmt={inr} onChange={setAmt} />
        <Field id="ls-r" label="Expected yearly return" value={rate} min={1} max={20} step={0.5} fmt={pct} onChange={setRate} />
        <Field id="ls-y" label="Time period" value={y} min={1} max={40} step={1} fmt={yrs} onChange={setY} />
      </div>
      <Result value={r.value} invested={r.invested} pts={r.pts} />
    </div>
  );
}

function Swp() {
  const [corpus, setCorpus] = useState(2500000);
  const [w, setW] = useState(15000);
  const [rate, setRate] = useState(8);
  const [y, setY] = useState(15);
  const r = M.swp(corpus, w, rate, y);
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>Take a fixed amount out every month while the rest stays invested.</p>
        <Field id="sw-c" label="Amount invested" value={corpus} min={100000} max={50000000} step={50000} fmt={inr} onChange={setCorpus} />
        <Field id="sw-w" label="Monthly withdrawal" value={w} min={1000} max={500000} step={1000} fmt={inr} onChange={setW} />
        <Field id="sw-r" label="Expected yearly return" value={rate} min={1} max={15} step={0.5} fmt={pct} onChange={setRate} />
        <Field id="sw-y" label="Time period" value={y} min={1} max={40} step={1} fmt={yrs} onChange={setY} />
      </div>
      <Out
        label="Left after the period"
        value={r.finalValue}
        rows={[["Total withdrawn", inr(r.withdrawn)], ["Money lasts", r.runsOutMonth === null ? `the full ${y} years` : span(r.runsOutMonth)]]}
        pts={r.pts}
        note={r.runsOutMonth === null ? "An illustration at a constant rate, not a forecast. Withdrawals from equity funds may be taxed." : "At this withdrawal the money runs out early. Lower the withdrawal or start with more."}
      />
    </div>
  );
}

function Returns() {
  const [inv, setInv] = useState(100000);
  const [cur, setCur] = useState(180000);
  const [y, setY] = useState(5);
  const r = M.returns(inv, cur, y);
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>Already invested in a fund? Enter what you put in and what it&apos;s worth now to see the yearly return you actually earned.</p>
        <Field id="rt-i" label="Amount invested" value={inv} min={1000} max={10000000} step={1000} fmt={inr} onChange={setInv} />
        <Field id="rt-c" label="Current value" value={cur} min={0} max={20000000} step={1000} fmt={inr} onChange={setCur} />
        <Field id="rt-y" label="Held for" value={y} min={0.5} max={30} step={0.5} fmt={yrs} onChange={setY} />
      </div>
      <Out
        label="Annualised return (CAGR)"
        text={`${r.cagrPct.toFixed(2)}%`}
        rows={[["Absolute return", `${r.absolutePct.toFixed(2)}%`], [r.gain >= 0 ? "Gain" : "Loss", inr(Math.abs(r.gain))]]}
        note="For a one-time investment. For SIPs, money went in at different times, so the right measure is XIRR, which your fund statement shows."
      />
    </div>
  );
}

function Retirement() {
  const [age, setAge] = useState(30);
  const [ret, setRet] = useState(60);
  const [life, setLife] = useState(85);
  const [exp, setExp] = useState(40000);
  const [inf, setInf] = useState(6);
  const [pre, setPre] = useState(12);
  const [post, setPost] = useState(8);
  const [saved, setSaved] = useState(500000);
  const r = M.retirement({ age, retireAge: Math.max(ret, age + 1), lifeTo: Math.max(life, ret + 1), monthlyExpense: exp, inflationPct: inf, prePct: pre, postPct: post, saved });
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>How much you need on the day you retire to cover rising expenses for the rest of your life, and the SIP that gets you there.</p>
        <Field id="re-a" label="Your age" value={age} min={18} max={65} step={1} fmt={yrs} onChange={setAge} />
        <Field id="re-r" label="Retire at" value={ret} min={35} max={75} step={1} fmt={yrs} onChange={setRet} />
        <Field id="re-l" label="Plan until age" value={life} min={60} max={100} step={1} fmt={yrs} onChange={setLife} />
        <Field id="re-e" label="Monthly expenses today" value={exp} min={5000} max={500000} step={1000} fmt={inr} onChange={setExp} />
        <Field id="re-i" label="Inflation" value={inf} min={0} max={12} step={0.5} fmt={pct} onChange={setInf} />
        <Field id="re-p" label="Return before retiring" value={pre} min={1} max={18} step={0.5} fmt={pct} onChange={setPre} />
        <Field id="re-q" label="Return after retiring" value={post} min={1} max={12} step={0.5} fmt={pct} onChange={setPost} />
        <Field id="re-s" label="Saved for retirement so far" value={saved} min={0} max={50000000} step={50000} fmt={inr} onChange={setSaved} />
      </div>
      <Out
        label="Monthly SIP needed"
        value={r.monthlySip}
        rows={[["Corpus needed at retirement", big(r.corpus)], ["Monthly expenses then", inr(r.monthlyExpenseThen)], ["Today's savings will grow to", big(r.savedThen)], ["Still to build", big(r.gap)]]}
        note={`Assumes expenses keep rising with inflation for ${r.yearsIn} years of retirement and constant returns. An illustration, not a plan.`}
      />
    </div>
  );
}

function Fire() {
  const [age, setAge] = useState(30);
  const [exp, setExp] = useState(50000);
  const [saved, setSaved] = useState(1000000);
  const [inv, setInv] = useState(50000);
  const [rate, setRate] = useState(12);
  const [inf, setInf] = useState(6);
  const [swr, setSwr] = useState(4);
  const r = M.fire({ age, monthlyExpense: exp, saved, monthlyInvest: inv, ratePct: rate, inflationPct: inf, swrPct: swr });
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>Financial independence: savings large enough that a safe yearly withdrawal covers your expenses. When could you get there?</p>
        <Field id="fi-a" label="Your age" value={age} min={18} max={65} step={1} fmt={yrs} onChange={setAge} />
        <Field id="fi-e" label="Monthly expenses today" value={exp} min={5000} max={500000} step={1000} fmt={inr} onChange={setExp} />
        <Field id="fi-s" label="Invested so far" value={saved} min={0} max={100000000} step={50000} fmt={inr} onChange={setSaved} />
        <Field id="fi-i" label="Investing every month" value={inv} min={0} max={1000000} step={1000} fmt={inr} onChange={setInv} />
        <Field id="fi-r" label="Expected yearly return" value={rate} min={1} max={18} step={0.5} fmt={pct} onChange={setRate} />
        <Field id="fi-f" label="Inflation" value={inf} min={0} max={12} step={0.5} fmt={pct} onChange={setInf} />
        <Field id="fi-w" label="Safe withdrawal rate" value={swr} min={2} max={6} step={0.25} fmt={pct} onChange={setSwr} />
      </div>
      <Out
        label="Financially independent at"
        text={r.month === null ? "Not within 60 years" : r.month === 0 ? "Already there" : `Age ${Math.floor(r.ageThen!)}`}
        rows={[["Your FIRE number today", big(r.numberToday)], ["FIRE number then (with inflation)", big(r.numberThen)], ["Time to get there", r.month === null ? "More than 60 years" : span(r.month)]]}
        pts={r.pts.length > 1 ? r.pts : undefined}
        note="FIRE number = yearly expenses ÷ safe withdrawal rate. Constant returns and inflation are assumed; real markets move."
      />
    </div>
  );
}

function Education() {
  const [cost, setCost] = useState(1500000);
  const [y, setY] = useState(15);
  const [inf, setInf] = useState(10);
  const [rate, setRate] = useState(12);
  const [saved, setSaved] = useState(100000);
  const r = M.education(cost, y, inf, rate, saved);
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>What a course that costs this much today will cost when your child needs it, and the SIP that covers it.</p>
        <Field id="ed-c" label="Cost of the course today" value={cost} min={100000} max={20000000} step={50000} fmt={inr} onChange={setCost} />
        <Field id="ed-y" label="Years until it's needed" value={y} min={1} max={25} step={1} fmt={yrs} onChange={setY} />
        <Field id="ed-i" label="Education inflation" value={inf} min={0} max={15} step={0.5} fmt={pct} onChange={setInf} />
        <Field id="ed-r" label="Expected yearly return" value={rate} min={1} max={18} step={0.5} fmt={pct} onChange={setRate} />
        <Field id="ed-s" label="Saved for it so far" value={saved} min={0} max={20000000} step={10000} fmt={inr} onChange={setSaved} />
      </div>
      <Out
        label="Monthly SIP needed"
        value={r.monthlySip}
        rows={[["Cost when it's needed", big(r.costThen)], ["Today's savings will grow to", big(r.savedThen)], ["Still to build", big(r.gap)]]}
        note="Education costs have tended to rise faster than general inflation. An illustration at constant rates, not a forecast."
      />
    </div>
  );
}

function Emergency() {
  const [exp, setExp] = useState(40000);
  const [m, setM] = useState(6);
  const [saved, setSaved] = useState(50000);
  const [monthly, setMonthly] = useState(10000);
  const r = M.emergency(exp, m, saved, monthly);
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <p>Money kept aside, easy to reach, for a job loss or a medical bill. Count only essentials: rent, EMIs, food, bills, insurance.</p>
        <Field id="em-e" label="Essential monthly expenses" value={exp} min={5000} max={500000} step={1000} fmt={inr} onChange={setExp} />
        <Field id="em-m" label="Months of cover" value={m} min={3} max={12} step={1} fmt={mons} onChange={setM} />
        <Field id="em-s" label="Already set aside" value={saved} min={0} max={5000000} step={5000} fmt={inr} onChange={setSaved} />
        <Field id="em-p" label="You can add each month" value={monthly} min={0} max={200000} step={1000} fmt={inr} onChange={setMonthly} />
      </div>
      <Out
        label="Emergency fund to keep"
        value={r.target}
        rows={[["Covered today", `${r.coveredMonths.toFixed(1)} of ${m} months`], ["Still to set aside", inr(r.gap)], ["Time to get there", r.gap === 0 ? "You're covered" : r.monthsToGo === null ? "Add a monthly amount" : span(r.monthsToGo)]]}
        meter={Math.min(1, r.target > 0 ? saved / r.target : 1)}
        note="Keep it somewhere safe and quick to withdraw, such as a savings account, fixed deposit or liquid fund, not in shares."
      />
    </div>
  );
}

const LOANS = {
  home: { label: "Home", amt: 5000000, max: 50000000, step: 100000, rate: 8.5, years: 20, maxY: 30 },
  car: { label: "Car", amt: 800000, max: 5000000, step: 25000, rate: 9, years: 5, maxY: 8 },
  personal: { label: "Personal", amt: 300000, max: 4000000, step: 10000, rate: 12, years: 3, maxY: 7 },
} as const;
type LoanKey = keyof typeof LOANS;

function Emi() {
  const [kind, setKind] = useState<LoanKey>("home");
  const L = LOANS[kind];
  const [amt, setAmt] = useState<number>(L.amt);
  const [rate, setRate] = useState<number>(L.rate);
  const [y, setY] = useState<number>(L.years);
  const pick = (k: LoanKey) => { setKind(k); setAmt(LOANS[k].amt); setRate(LOANS[k].rate); setY(LOANS[k].years); };
  const r = M.emi(amt, rate, y);
  const share = r.total > 0 ? amt / r.total : 1;
  return (
    <div className="bp-calc">
      <div className="bp-calc__in">
        <div className="bp-calc__kinds" role="radiogroup" aria-label="Loan type">
          {(Object.keys(LOANS) as LoanKey[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} className={kind === k ? "is-on" : ""} onClick={() => pick(k)}>{LOANS[k].label} loan</button>
          ))}
        </div>
        <Field id="emi-a" label="Loan amount" value={amt} min={L.step * 2} max={L.max} step={L.step} fmt={inr} onChange={setAmt} />
        <Field id="emi-r" label="Interest rate (yearly)" value={rate} min={5} max={24} step={0.05} fmt={(n) => `${n.toFixed(2)}%`} onChange={setRate} />
        <Field id="emi-y" label="Tenure" value={y} min={1} max={L.maxY} step={1} fmt={yrs} onChange={setY} />
      </div>
      <Out
        label="Monthly EMI"
        value={r.emi}
        rows={[["Principal", inr(amt)], ["Total interest", inr(r.interest)], ["Total you pay", inr(r.total)]]}
        meter={share}
        meterLabels={["Principal", "Interest"]}
        note="Reducing-balance EMI at a fixed rate. Your lender's figure may differ slightly with processing fees, insurance or rate changes."
      />
    </div>
  );
}

/** a general result panel: headline figure, rows, an optional chart or split bar */
function Out({ label, value, text, rows = [], pts, meter, meterLabels, note }: { label: string; value?: number; text?: string; rows?: [string, string][]; pts?: M.Year[]; meter?: number; meterLabels?: [string, string]; note: string }) {
  const shown = useRoll(value ?? 0);
  return (
    <div className="bp-calc__out" aria-live="polite">
      <div className="bp-calc__big"><small>{label}</small>{text ?? inr(shown)}</div>
      {meter !== undefined && (
        <div className="bp-split">
          <div className="bp-split__bar"><i style={{ width: `${Math.max(0, Math.min(1, meter)) * 100}%` }} /></div>
          {meterLabels && <div className="bp-split__k"><span><i className="is-a" />{meterLabels[0]} {Math.round(meter * 100)}%</span><span><i className="is-b" />{meterLabels[1]} {Math.round((1 - meter) * 100)}%</span></div>}
        </div>
      )}
      {pts && pts.length > 0 && <Bars pts={pts} />}
      {rows.length > 0 && <div className="bp-calc__rows">{rows.map(([k, v]) => <div key={k}>{k}<b>{v}</b></div>)}</div>}
      <p className="bp-calc__note">{note}</p>
    </div>
  );
}

function Result({ value, invested, pts, rows = [] }: { value: number; invested: number; pts: Pt[]; rows?: [string, string][] }) {
  const shown = useRoll(value);
  const gain = Math.max(0, value - invested);
  return (
    <div className="bp-calc__out" aria-live="polite">
      <div className="bp-calc__big"><small>Estimated value</small>{inr(shown)}</div>
      <div className="bp-legend">
        <span><i style={{ background: "#71dcfc" }} />Invested <b>{inr(invested)}</b></span>
        <span><i style={{ background: "#2b5ad5" }} />Estimated gain <b>{inr(gain)}</b></span>
      </div>
      <Bars pts={pts} />
      {rows.length > 0 && <div className="bp-calc__rows">{rows.map(([k, v]) => <div key={k}>{k}<b>{v}</b></div>)}</div>}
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
  { k: "sip", label: "SIP", C: Sip },
  { k: "stepup", label: "Step-up SIP", C: StepUp },
  { k: "lumpsum", label: "Lumpsum", C: Lumpsum },
  { k: "swp", label: "SWP", C: Swp },
  { k: "returns", label: "Fund returns", C: Returns },
  { k: "retirement", label: "Retirement", C: Retirement },
  { k: "fire", label: "FIRE", C: Fire },
  { k: "education", label: "Child education", C: Education },
  { k: "emergency", label: "Emergency fund", C: Emergency },
  { k: "emi", label: "EMI", C: Emi },
  { k: "position", label: "Position size", C: Position },
];

/** The calculators behind a wrapping strip of tabs with a sliding pill. */
export function Calculators() {
  const [tab, setTab] = useState("sip");
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const b = bar.current?.querySelector<HTMLElement>(`[data-k="${tab}"]`);
      if (b) setPill({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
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
      <div ref={bar} className="bp-tabs bp-tabs--wrap" role="tablist" aria-label="Calculators">
        <span className="bp-tabs__pill" style={{ translate: `${pill.x}px ${pill.y}px`, width: pill.w, height: pill.h, top: 0, left: 0 }} aria-hidden />
        {TABS.map((t) => (
          <button key={t.k} data-k={t.k} type="button" role="tab" aria-selected={tab === t.k} className={tab === t.k ? "is-on" : ""} onClick={() => setTab(t.k)}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel" key={tab} style={{ animation: "bp-fade 700ms cubic-bezier(0.16,1,0.3,1) both" }}>
        <Active />
      </div>
    </div>
  );
}
