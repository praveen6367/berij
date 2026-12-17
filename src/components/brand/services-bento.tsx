"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, BrandMark } from "./brand";
import "@/styles/berij-services-bento.css";

/* ==========================================================================
   Services bento. Each tile carries a small composition of floating glass
   widgets layered in depth (the reference's style): they rise in when the
   section arrives, idle with a gentle float, part in parallax under the
   pointer, and the tile's edge lights up where the cursor is.
   Copy comes from the services menu in content/site.ts; figures inside the
   graphics are illustrations and are labelled as examples.
   ========================================================================== */

type Tile = { key: string; href: string; title: string; body: string; tint: string };

const TILES: Tile[] = [
  { key: "advisory", href: "/services/advisory", title: "Advisory & portfolio management", body: "Research-led plans around your goals, with the risks explained before anything is decided.", tint: "#2b5ad5" },
  { key: "live", href: "/services/live-trading", title: "Live trading streams", body: "Sit in on live sessions while experienced traders explain each setup as it happens.", tint: "#3b6dff" },
  { key: "funds", href: "/services/mutual-funds", title: "Mutual fund investments", body: "SIP or lumpsum schemes chosen around what you're saving for.", tint: "#1fa6c9" },
  { key: "insurance", href: "/services/insurance", title: "Insurance solutions", body: "Life, health and medical cover, sized to your family and your goals.", tint: "#6a4dff" },
  { key: "unlisted", href: "/services/unlisted-shares", title: "Unlisted & pre-IPO shares", body: "Private companies before they list, with lock-ins and liquidity explained first.", tint: "#d0503f" },
];

const z = (n: number) => ({ "--z": n } as React.CSSProperties);

function Check() {
  return <svg viewBox="0 0 12 12" aria-hidden><path d="M2.5 6.2l2.2 2.2 4.8-4.8" /></svg>;
}

/* ---- the five compositions ---- */

function Advisory() {
  return (
    <>
      <div className="sb-w sb-adv-risk" style={z(1)}>
        <span className="sb-k">Risk profile</span>
        <b className="sb-v"><i className="sb-warn">▲</i> Moderate</b>
        <span className="sb-line" /><span className="sb-line sb-line--s" />
        <div className="sb-adv-bars"><i style={{ "--h": "78%" } as React.CSSProperties} /><i style={{ "--h": "34%" } as React.CSSProperties} /></div>
      </div>
      <div className="sb-w sb-adv-main" style={z(2)}>
        <div className="sb-adv-top">
          <div>
            <span className="sb-adv-t">Your plan is</span>
            <b className="sb-adv-ok"><i><Check /></i>On track</b>
          </div>
          <div className="sb-ring">
            <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" /><circle className="sb-ring__arc" cx="32" cy="32" r="27" pathLength={1} /></svg>
            <span>72<small>%</small></span>
          </div>
        </div>
        <svg className="sb-adv-chart" viewBox="0 0 240 90" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="sb-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b8cff" stopOpacity="0.35" /><stop offset="1" stopColor="#5b8cff" stopOpacity="0" /></linearGradient>
          </defs>
          <path className="sb-area" d="M0 78 L30 70 L58 74 L88 56 L118 60 L150 40 L182 46 L212 24 L240 14 L240 90 L0 90 Z" fill="url(#sb-area)" />
          <path className="sb-draw" d="M0 78 L30 70 L58 74 L88 56 L118 60 L150 40 L182 46 L212 24 L240 14" pathLength={1} />
        </svg>
        <span className="sb-dot" />
        <span className="sb-tag">Example</span>
      </div>
      <div className="sb-w sb-adv-chip" style={z(3)}>
        <span className="sb-k">Goal-based</span>
        <b className="sb-v sb-up">↗ Reviewed over time</b>
      </div>
      <div className="sb-chip sb-adv-note" style={z(3)}><i><Check /></i>Risks explained first</div>
    </>
  );
}

function Live() {
  return (
    <>
      <div className="sb-feature" style={z(2)}>
        <b>Live market</b>
        <span>sessions</span>
        <svg className="sb-arrow" viewBox="0 0 160 90" aria-hidden><path className="sb-arrow__p" d="M6 80 C 52 78, 88 60, 140 14" pathLength={1} /><path className="sb-arrow__h" d="M120 12 L142 12 L140 34" /></svg>
        <div className="sb-cyl"><i style={{ "--h": "34%" } as React.CSSProperties} /><i style={{ "--h": "56%" } as React.CSSProperties} /><i style={{ "--h": "82%" } as React.CSSProperties} /></div>
      </div>
      <div className="sb-chip sb-live-badge" style={z(3)}><i className="sb-rec" />Live</div>
      <div className="sb-chip sb-live-q" style={z(3)}><i className="sb-ic">?</i>Questions welcome</div>
    </>
  );
}

function Funds() {
  return (
    <>
      <div className="sb-w sb-fund-sip" style={z(1)}>
        <span className="sb-k">Monthly SIP</span>
        <b className="sb-v">Same date, every month</b>
        <div className="sb-sip">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--i": i, "--h": `${30 + i * 9}%` } as React.CSSProperties} />)}</div>
      </div>
      <div className="sb-w sb-fund-mix" style={z(2)}>
        <span className="sb-k">Diversified</span>
        <div className="sb-mix"><i style={{ "--w": "55%" } as React.CSSProperties} /><i style={{ "--w": "30%" } as React.CSSProperties} /><i style={{ "--w": "15%" } as React.CSSProperties} /></div>
        <div className="sb-mix__keys"><span>Equity</span><span>Debt</span><span>Gold</span></div>
        <span className="sb-tag">Example</span>
      </div>
      <div className="sb-chip sb-fund-chip" style={z(3)}><i><Check /></i>SIP · Lumpsum</div>
    </>
  );
}

function Insurance() {
  return (
    <div className="sb-fan" style={z(2)}>
      <div className="sb-fan__card sb-fan__card--1"><span className="sb-gloss sb-gloss--a"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg></span><b>Life</b></div>
      <div className="sb-fan__card sb-fan__card--2"><span className="sb-gloss sb-gloss--b"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" /></svg></span><b>Health</b></div>
      <div className="sb-fan__card sb-fan__card--3"><span className="sb-gloss sb-gloss--c"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" /></svg></span><b>Medical</b></div>
    </div>
  );
}

function Unlisted() {
  return (
    <>
      <div className="sb-orb sb-orb--a" style={z(1)} />
      <div className="sb-w sb-un-main" style={z(2)}>
        <div className="sb-un-head"><span className="sb-orb sb-orb--logo" /><div><b>Unlisted company</b><span className="sb-line sb-line--s" /></div></div>
        <div className="sb-un-bar"><span>Lock-in explained</span><b /></div>
        <div className="sb-un-cols"><div><span className="sb-k">Liquidity</span><span className="sb-line" /></div><div><span className="sb-k">Valuation</span><span className="sb-line" /></div></div>
      </div>
      <div className="sb-w sb-un-tilt" style={z(3)}>
        <b className="sb-v sb-risk">▲ Higher risk</b>
        <span className="sb-line" />
      </div>
    </>
  );
}

const ART: Record<string, () => React.ReactElement> = { advisory: Advisory, live: Live, funds: Funds, insurance: Insurance, unlisted: Unlisted };

/** pointer position drives the edge light and the parallax of each layer */
function track(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
  el.style.setProperty("--mx", (x * 2 - 1).toFixed(3));
  el.style.setProperty("--my", (y * 2 - 1).toFixed(3));
}
function release(e: React.PointerEvent<HTMLElement>) {
  ["--px", "--py", "--mx", "--my"].forEach((k) => e.currentTarget.style.removeProperty(k));
}

export function ServicesBento() {
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className={`sb ${inView ? "is-in" : ""}`} aria-labelledby="sb-title">
      <div className="sb-head">
        <h2 id="sb-title">Everything you need, <span className="bj-em">under one roof.</span></h2>
        <p>Advice, investing, protection and live market learning, from the same team that teaches you.</p>
      </div>

      <div className="sb-grid">
        {TILES.map((t, i) => {
          const Art = ART[t.key];
          return (
            <Link
              key={t.key}
              href={t.href}
              className={`sb-tile sb-tile--${t.key}`}
              style={{ "--tint": t.tint, "--n": i } as React.CSSProperties}
              onPointerMove={track}
              onPointerLeave={release}
            >
              <div className="sb-stage" aria-hidden><Art /></div>
              <div className="sb-copy">
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <span className="sb-go">Explore <ArrowIcon /></span>
              </div>
            </Link>
          );
        })}
        <Link href="/contact" className="sb-tile sb-tile--start" style={{ "--tint": "#2b5ad5", "--n": 5 } as React.CSSProperties} onPointerMove={track} onPointerLeave={release}>
          <div className="sb-start__mark" aria-hidden><span className="sb-start__ring" /><BrandMark tone="white" size={34} /></div>
          <div className="sb-copy">
            <h3>Not sure where to start?</h3>
            <p>Tell us what you’re working towards and we’ll point you to the right service.</p>
            <span className="sb-go sb-go--solid">Talk to us <ArrowIcon /></span>
          </div>
        </Link>
      </div>
    </section>
  );
}
