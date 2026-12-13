"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { contact, socials } from "@/content/berij";
import { MARKS } from "@/content/social-icons";

/* the stage is drawn at 1216 × 540 and scaled to fit; tiles are 92px on a 112px pitch */
const X0 = 452, P = 112, T = 92, COLS = 7, ROWS = 5;
const STAGE_W = X0 + COLS * P - 20, STAGE_H = ROWS * P - 20;
/* the card: full width on top, cut away bottom-right where the tiles reach in */
const CW = X0 + 2 * P - 22, CH = 400, NX = X0 - 22, NY = 2 * P - 22, CR = 30;
const CARD = `M${CR} 0H${CW - CR}Q${CW} 0 ${CW} ${CR}V${NY - CR}Q${CW} ${NY} ${CW - CR} ${NY}H${NX + CR}Q${NX} ${NY} ${NX} ${NY + CR}V${CH - CR}Q${NX} ${CH} ${NX - CR} ${CH}H${CR}Q0 ${CH} 0 ${CH - CR}V${CR}Q0 0 ${CR} 0Z`;

/** which mark sits in each slot, row by row; null slots sit under the card or the contact box */
const LAYOUT: (string | null)[][] = [
  [null, null, "x", "threads", "pinterest", "snapchat", "reddit"],
  [null, null, "telegram", "discord", "youtube", "spotify", "medium"],
  ["quora", "instagram", "tradingview", "linkedin", "substack", "twitch", "signal"],
  ["googlenews", "applepodcasts", "facebook", "bluesky", "whatsapp", "mastodon", "gmail"],
  [null, null, "zoom", "tumblr", "vimeo", "line", "wechat"],
];
const OURS = socials.map((s) => s.key as string);
const SPOT = 2600;

export function SocialWall() {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const [live, setLive] = useState(false);
  const lit = hover ?? OURS[spot];

  // scale the drawn stage to the space we have (desktop and tablet)
  useEffect(() => {
    const w = wrap.current;
    if (!w) return;
    const ro = new ResizeObserver(() => {
      const s = Math.min(1, w.clientWidth / STAGE_W);
      w.style.setProperty("--k", s.toFixed(4));
    });
    ro.observe(w);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the spotlight walks through Berij's own channels
  useEffect(() => {
    if (!live || hover) return;
    const t = window.setTimeout(() => setSpot((s) => (s + 1) % OURS.length), SPOT);
    return () => window.clearTimeout(t);
  }, [live, hover, spot]);

  // reveal: the card rises, then the tiles ripple out from the notch corner
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.from(".bjs-head > *", { opacity: 0, y: 26, filter: "blur(10px)", duration: 1.1, stagger: 0.1 })
        .from(".bjs-card", { opacity: 0, y: 50, duration: 1.3 }, 0.15)
        .from(".bjs-card__in > *", { opacity: 0, y: 20, duration: 1, stagger: 0.1 }, 0.4)
        .from(".bjs-talk", { opacity: 0, y: 30, duration: 1.1 }, 0.35)
        .from(".bjs-tile", {
          opacity: 0, scale: 0.4, duration: 0.9, ease: "back.out(1.8)",
          stagger: { each: 0.035, from: [0, 0], grid: "auto" },
        }, 0.3);
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io?.disconnect(); } }, { threshold: 0.2 });
      io.observe(el);
    }, el);
    return () => { io?.disconnect(); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id="connect" className="bjs" aria-labelledby="bjs-title">
      <div className="bjs-head">
        <h2 id="bjs-title">Stay close to <span className="bj-em">the market.</span></h2>
        <p>Follow Berij wherever you spend your time for updates, lessons and market reads.</p>
      </div>

      <div ref={wrap} className="bjs-wrap" style={{ "--sw": STAGE_W, "--sh": STAGE_H } as React.CSSProperties}>
        <div className="bjs-stage">
          <div className="bjs-card" style={{ width: CW, height: CH }}>
            <svg className="bjs-card__bg" viewBox={`0 0 ${CW} ${CH}`} aria-hidden>
              <defs>
                <linearGradient id="bjs-card-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#1a8a3a" />
                  <stop offset="0.6" stopColor="#22a845" />
                  <stop offset="1" stopColor="#2fbc3f" />
                </linearGradient>
                <radialGradient id="bjs-card-glow" cx="0.85" cy="0" r="0.7">
                  <stop offset="0" stopColor="#d7f36b" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#d7f36b" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path d={CARD} fill="url(#bjs-card-g)" />
              <path d={CARD} fill="url(#bjs-card-glow)" />
            </svg>
            <div className="bjs-card__in" style={{ width: NX }}>
              <span className="bjs-badge" aria-hidden>
                <svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" /><path d="M17 3.5v7M13.5 7h7" /></svg>
              </span>
              <div>
              <p>
                Follow Berij on <b>Telegram, YouTube, Instagram, LinkedIn, Facebook and WhatsApp</b> for live
                market updates, lessons and quick market reads.
              </p>
              <p className="bjs-now" key={lit} aria-live="polite">
                <svg viewBox="0 0 24 24" aria-hidden><path d={MARKS[lit].d} /></svg>
                <span><b>{socials.find((s) => s.key === lit)?.label}</b> {socials.find((s) => s.key === lit)?.line}</span>
              </p>
              </div>
            </div>
          </div>

          <div className="bjs-talk" style={{ width: CW, top: 4 * P }}>
            <p>Prefer to talk? Call <a href={`tel:${contact.tel}`}>{contact.phone}</a><br />or write to <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <a className="bj-btn bj-btn--sm" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>

          <ul className="bjs-grid" aria-label="Berij on social media" onMouseLeave={() => setHover(null)}>
            {LAYOUT.flatMap((row, r) =>
              row.map((k, c) => {
                if (!k) return null;
                const m = MARKS[k];
                const ours = socials.find((s) => s.key === k);
                const pos = { left: X0 + c * P, top: r * P, width: T, height: T } as React.CSSProperties;
                if (!ours) {
                  return (
                    <li key={k} className="bjs-tile" style={{ ...pos, "--d": `${((r * 7 + c * 3) % 9) * -0.7}s` } as React.CSSProperties} aria-hidden>
                      <svg viewBox="0 0 24 24"><path d={m.d} /></svg>
                    </li>
                  );
                }
                const on = lit === k;
                return (
                  <li key={k} className={`bjs-tile is-ours${on ? " is-lit" : ""}`} style={{ ...pos, "--c": m.hex } as React.CSSProperties}>
                    <a href={ours.href} target="_blank" rel="noopener noreferrer" aria-label={`Berij on ${ours.label}`} onMouseEnter={() => setHover(k)} onFocus={() => setHover(k)} onBlur={() => setHover(null)}>
                      <svg viewBox="0 0 24 24" aria-hidden>
                        {k === "instagram" && (
                          <defs>
                            <radialGradient id="bjs-ig" cx="0.3" cy="1.07" r="1.2">
                              <stop offset="0" stopColor="#fdf497" /><stop offset="0.1" stopColor="#fdf497" />
                              <stop offset="0.5" stopColor="#fd5949" /><stop offset="0.68" stopColor="#d6249f" /><stop offset="1" stopColor="#285AEB" />
                            </radialGradient>
                          </defs>
                        )}
                        <path d={m.d} fill={k === "instagram" ? "url(#bjs-ig)" : m.hex} />
                      </svg>
                    </a>
                  </li>
                );
              }),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
