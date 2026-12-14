"use client";

import { useEffect, useRef, useState } from "react";
import { videoReviews } from "@/content/berij";
import "@/styles/berij-video-reviews.css";

/** card heights by distance from the centre, as a share of the stage height */
const SCALE = [1, 0.74, 0.56, 0.42, 0.32];
const GAP = 14;

/**
 * Video course reviews. The centre card opens wide: a short quote beside the clip.
 * Neighbours step down in size on both sides; picking one glides it to the centre.
 * Only the centre clip is a real <video>; the rest are posters.
 */
export function VideoReviews() {
  const n = videoReviews.length;
  const [active, setActive] = useState(0);
  const [sound, setSound] = useState(false);
  const [box, setBox] = useState({ h: 470, text: 300, narrow: false });
  const stage = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  // size the stage from its own width
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth;
      const narrow = w < 760;
      setBox({ h: narrow ? Math.min(440, Math.round(w * 1.05)) : Math.min(500, Math.max(380, Math.round(w * 0.36))), text: narrow ? 0 : Math.min(320, Math.round(w * 0.24)), narrow });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // play only while the section is on screen
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (visible) v.play().catch(() => {});
    else v.pause();
  }, [visible, active]);

  const go = (i: number) => {
    setActive(((i % n) + n) % n);
    setSound(false);
  };

  const toggleSound = () => {
    const v = vid.current;
    if (!v) return;
    const on = !sound;
    v.muted = !on;
    if (on) { v.currentTime = 0; v.play().catch(() => {}); }
    setSound(on);
  };

  // lay the cards out from the centre outwards
  const vw = (d: number) => box.h * (SCALE[Math.min(d, SCALE.length - 1)]) * (2 / 3);
  const pos = videoReviews.map((_, i) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const a = Math.abs(d);
    const centreW = vw(0) + box.text;
    let x = 0;
    if (a > 0) {
      x = centreW / 2 + GAP + vw(1) / 2;
      for (let k = 2; k <= a; k++) x += vw(k - 1) / 2 + GAP + vw(k) / 2;
      x *= Math.sign(d);
    }
    return { d, a, x, w: a === 0 ? centreW : vw(a), h: box.h * SCALE[Math.min(a, SCALE.length - 1)] };
  });

  const cur = videoReviews[active];
  const touchX = useRef<number | null>(null);

  return (
    <section className="bjv" aria-labelledby="bjv-title">
      <div className="bjv-head">
        <h2 id="bjv-title">Students, in <span className="bj-em">their own words.</span></h2>
        <p>Short course reviews from Berij students. Pick a card to watch, then turn the sound on.</p>
      </div>

      <div
        ref={stage}
        className={`bjv-stage ${box.narrow ? "is-narrow" : ""}`}
        style={{ height: box.h + 40 }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
        }}
      >
        {videoReviews.map((r, i) => {
          const p = pos[i];
          const on = p.a === 0;
          return (
            <div
              key={r.src}
              className={`bjv-card ${on ? "is-on" : ""}`}
              style={{
                width: p.w, height: p.h, zIndex: 10 - p.a,
                transform: `translate(calc(${p.x}px - 50%), -50%)`,
                opacity: p.a > 3 ? 0 : 1,
                pointerEvents: p.a > 3 ? "none" : undefined,
              } as React.CSSProperties}
              aria-hidden={!on && p.a > 3}
            >
              {on && box.text > 0 && (
                <div className="bjv-quote" key={`q${active}`}>
                  <span className="bjv-quote__mark" aria-hidden>“</span>
                  <p>{r.quote}</p>
                  <span className="bjv-quote__who"><b>{r.name}</b>{r.course && <span>{r.course}</span>}</span>
                </div>
              )}
              <div className="bjv-media">
                {on ? (
                  <video
                    ref={vid}
                    key={r.src}
                    src={r.src}
                    poster={r.poster}
                    muted={!sound}
                    loop={!sound}
                    playsInline
                    preload="metadata"
                    controls={sound}
                    onEnded={() => setSound(false)}
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.poster} alt="" loading="lazy" decoding="async" />
                )}
                {on ? (
                  !sound && (
                    <button type="button" className="bjv-sound" onClick={toggleSound}>
                      <svg viewBox="0 0 20 20" aria-hidden><path d="M3 8v4h3l4 3V5L6 8H3z" /><path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5.5a6.5 6.5 0 0 1 0 9" fill="none" /></svg>
                      Tap for sound · {r.duration}
                    </button>
                  )
                ) : (
                  <button type="button" className="bjv-pick" onClick={() => go(i)} aria-label={`Play review ${i + 1} of ${n}${r.name ? `, ${r.name}` : ""}`}>
                    <span aria-hidden><svg viewBox="0 0 12 12"><path d="M3 2l7 4-7 4z" /></svg></span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {box.narrow && (
        <div className="bjv-quote bjv-quote--below" key={`m${active}`}>
          <p>“{cur.quote}”</p>
          <span className="bjv-quote__who"><b>{cur.name}</b>{cur.course && <span>{cur.course}</span>}</span>
        </div>
      )}

      <div className="bjv-nav">
        <button type="button" onClick={() => go(active - 1)} aria-label="Previous review">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>
        </button>
        <div className="bjv-dots" role="tablist" aria-label="Choose a review">
          {videoReviews.map((r, i) => (
            <button key={r.src} type="button" role="tab" aria-selected={i === active} aria-label={`Review ${i + 1}`} className={i === active ? "is-on" : ""} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" onClick={() => go(active + 1)} aria-label="Next review">
          <svg viewBox="0 0 16 16" aria-hidden><path d="m6 3 5 5-5 5" /></svg>
        </button>
      </div>
    </section>
  );
}
