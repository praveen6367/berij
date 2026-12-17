"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services, why } from "@/content/berij";

gsap.registerPlugin(ScrollTrigger);

const W = Object.fromEntries(why.map((w) => [w.key, w])) as Record<(typeof why)[number]["key"], (typeof why)[number]>;

/** glyphs for the six services, in the order of `services` */
const SVC_D: Record<(typeof services)[number]["key"], string> = {
  education: "M3.5 8.5 12 4.5l8.5 4-8.5 4-8.5-4Zm3.5 2v4.2c0 1.5 2.2 2.8 5 2.8s5-1.3 5-2.8v-4.2",
  live: "M9 7.5v9l7.5-4.5L9 7.5Z",
  advisory: "M4 19V5m0 14h16M8 15l3.5-4 3 2.5L19 8",
  funds: "M12 3v9h9A9 9 0 1 1 12 3Zm3 0a6 6 0 0 1 6 6h-6V3Z",
  insurance: "M12 3 5 6v5c0 4.4 3 8.2 7 9.5 4-1.3 7-5.1 7-9.5V6l-7-3Z",
  unlisted: "M12 3c3 2 4.5 5 4.5 8.5L14 15h-4l-2.5-3.5C7.5 8 9 5 12 3Zm-2 12-2 4m6-4 2 4",
};


/* ------------------------------------------------------------------ */
/* live candle chart (decorative: a random walk, no real prices)      */
/* ------------------------------------------------------------------ */
type Candle = { o: number; c: number; h: number; l: number };

function useLiveChart(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const STEP = 12, PERIOD = 1500;
    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    // seed history with a gently rising walk
    const data: Candle[] = [];
    let p = 100;
    for (let i = 0; i < 60; i++) {
      const o = p, c = o + (Math.random() - 0.42) * 3.2;
      data.push({ o, c, h: Math.max(o, c) + Math.random() * 1.6, l: Math.min(o, c) - Math.random() * 1.6 });
      p = c;
    }
    let target = data[data.length - 1].c;
    let born = performance.now();
    let lo = 0, hi = 0, ready = false;
    let px = -1, hx = -1, reveal = still ? 1 : 0, revealAt = 0;
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; };
    const onLeave = () => { px = -1; };
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);

    let raf = 0, visible = false;
    const frame = (now: number) => {
      const dark = document.documentElement.dataset.theme === "dark";
      const ink = dark ? "242,245,241" : "12,26,16";
      let age = (now - born) / PERIOD;
      if (age >= 1 && !still) {
        const last = data[data.length - 1];
        const o = last.c;
        data.push({ o, c: o, h: o, l: o });
        if (data.length > 120) data.shift();
        target = o + (Math.random() - 0.44) * 3.4;
        born = now; age = 0;
      }
      // the forming candle wanders toward its target
      const cur = data[data.length - 1];
      if (!still) cur.c += (target - cur.c) * 0.08 + (Math.random() - 0.5) * 0.18;
      cur.h = Math.max(cur.h, cur.c, cur.o); cur.l = Math.min(cur.l, cur.c, cur.o);

      const n = Math.ceil(w / STEP) + 2;
      const view = data.slice(-n);
      let vmin = Infinity, vmax = -Infinity;
      view.forEach((d) => { vmin = Math.min(vmin, d.l); vmax = Math.max(vmax, d.h); });
      const pad = (vmax - vmin) * 0.18 + 0.5;
      if (!ready) { lo = vmin - pad; hi = vmax + pad; ready = true; }
      lo += (vmin - pad - lo) * 0.06; hi += (vmax + pad - hi) * 0.06;
      const top = 18, bot = h - 10;
      const y = (v: number) => bot - ((v - lo) / (hi - lo)) * (bot - top);
      if (!revealAt) revealAt = now;
      if (reveal < 1) { const t = Math.min(1, (now - revealAt) / 1800); reveal = 1 - Math.pow(1 - t, 4); }
      hx = px < 0 ? -1 : hx < 0 ? px : hx + (px - hx) * 0.18;
      const shift = still ? 0 : Math.min(1, age) * STEP; // smooth slide left while a candle forms
      const xOf = (i: number) => w - 34 - (view.length - 1 - i) * STEP - shift + STEP;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // hairline grid
      ctx.strokeStyle = `rgba(${ink},0.06)`; ctx.lineWidth = 1;
      for (let g = 1; g < 4; g++) { const gy = Math.round(top + ((bot - top) * g) / 4) + 0.5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, w * reveal, h); ctx.clip();

      // quiet range ticks behind the line
      ctx.strokeStyle = `rgba(${ink},0.1)`;
      view.forEach((d, i) => { const X = Math.round(xOf(i)) + 0.5; ctx.beginPath(); ctx.moveTo(X, y(d.h)); ctx.lineTo(X, y(d.l)); ctx.stroke(); });

      // smooth curve through the closes (midpoint quadratics)
      const pts = view.map((d, i) => [xOf(i), y(d.c)] as const);
      const curve = () => {
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
          ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
        }
        const L = pts[pts.length - 1]; ctx.lineTo(L[0], L[1]);
      };
      const area = ctx.createLinearGradient(0, top, 0, bot);
      area.addColorStop(0, dark ? "rgba(95, 162, 228,0.14)" : "rgba(26, 51, 179,0.1)"); area.addColorStop(1, "rgba(26, 51, 179,0)");
      curve(); ctx.lineTo(pts[pts.length - 1][0], bot); ctx.lineTo(pts[0][0], bot); ctx.closePath(); ctx.fillStyle = area; ctx.fill();
      const stroke = ctx.createLinearGradient(0, 0, w, 0);
      stroke.addColorStop(0, `rgba(${ink},0)`); stroke.addColorStop(0.3, `rgba(${ink},0.55)`); stroke.addColorStop(1, `rgba(${ink},0.95)`);
      curve(); ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
      ctx.restore();

      // last value: accent dot, slow ring, faint level rail
      const [lx, ly] = pts[pts.length - 1];
      if (reveal > 0.98) {
        ctx.strokeStyle = dark ? "rgba(95, 162, 228,0.25)" : "rgba(26, 51, 179,0.25)"; ctx.setLineDash([2, 4]);
        ctx.beginPath(); ctx.moveTo(0, Math.round(ly) + 0.5); ctx.lineTo(w, Math.round(ly) + 0.5); ctx.stroke(); ctx.setLineDash([]);
        const pulse = (now % 2400) / 2400;
        ctx.strokeStyle = `rgba(26, 51, 179,${0.5 * (1 - pulse)})`; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(lx, ly, 3 + pulse * 10, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = dark ? "#5fa2e4" : "#1a33b3"; ctx.beginPath(); ctx.arc(lx, ly, 2.8, 0, Math.PI * 2); ctx.fill();
      }

      // gliding crosshair: snaps to the curve under the pointer
      if (hx >= 0) {
        let k = 0; pts.forEach(([X], i) => { if (Math.abs(X - hx) < Math.abs(pts[k][0] - hx)) k = i; });
        const Y = pts[k][1] + (k < pts.length - 1 ? (pts[k + 1][1] - pts[k][1]) * ((hx - pts[k][0]) / STEP) : 0);
        const X = Math.round(hx) + 0.5;
        const vg = ctx.createLinearGradient(0, 0, 0, h);
        vg.addColorStop(0, `rgba(${ink},0)`); vg.addColorStop(0.5, `rgba(${ink},0.3)`); vg.addColorStop(1, `rgba(${ink},0)`);
        ctx.strokeStyle = vg; ctx.beginPath(); ctx.moveTo(X, 0); ctx.lineTo(X, h); ctx.stroke();
        ctx.fillStyle = dark ? "#0f1016" : "#fff"; ctx.strokeStyle = `rgba(${ink},0.9)`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(hx, Y, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      if (visible && !still) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      cv.removeEventListener("pointermove", onMove); cv.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

/* ------------------------------------------------------------------ */

export function WhyBento() {
  const root = useRef<HTMLElement>(null);
  const chart = useRef<HTMLCanvasElement>(null);
  const [svc, setSvc] = useState(0);
  const [honest, setHonest] = useState(true);
  useLiveChart(chart);

  // cycle the service name under "Everything under one roof"
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSvc((i) => (i + 1) % services.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    // 3D tilt + spotlight per tile
    const tiles = Array.from(el.querySelectorAll<HTMLElement>(".bjw-tile"));
    const handlers = tiles.map((t) => {
      const move = (e: PointerEvent) => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.setProperty("--sx", `${x * 100}%`);
        t.style.setProperty("--sy", `${y * 100}%`);
        
      };
      const leave = () => { t.style.setProperty("--rx", "0deg"); t.style.setProperty("--ry", "0deg"); };
      t.addEventListener("pointermove", move);
      t.addEventListener("pointerleave", leave);
      return () => { t.removeEventListener("pointermove", move); t.removeEventListener("pointerleave", leave); };
    });

    // the big mark leans away from the pointer
    const mark = el.querySelector<HTMLElement>(".bjw-mark");
    const qx = mark ? gsap.quickTo(mark, "x", { duration: 1.6, ease: "expo.out" }) : null;
    const qy = mark ? gsap.quickTo(mark, "y", { duration: 1.6, ease: "expo.out" }) : null;
    const onStage = (e: PointerEvent) => {
      if (!qx || !qy || still) return;
      const r = el.getBoundingClientRect();
      qx(((e.clientX - r.left) / r.width - 0.5) * -50);
      qy(((e.clientY - r.top) / r.height - 0.5) * -36);
    };
    if (fine) el.addEventListener("pointermove", onStage);
    const off = () => { handlers.forEach((f) => f()); el.removeEventListener("pointermove", onStage); };

    if (still) { el.classList.add("is-still", "is-on"); return off; }

    const ctx = gsap.context(() => {
      gsap.fromTo("[data-why-head] > *", { y: 34, opacity: 0, filter: "blur(12px)" }, {
        y: 0, opacity: 1, filter: "blur(0px)", duration: 1.3, stagger: 0.12, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });

      const t = gsap.timeline({ scrollTrigger: { trigger: ".bjw-grid", start: "top 78%", once: true } });
      t.fromTo(".bjw-mark__in", { yPercent: 30, rotate: -24, opacity: 0, scale: 0.8 }, { yPercent: 0, rotate: 0, opacity: 1, scale: 1, duration: 2.2, ease: "expo.out" }, 0)
        .fromTo(".bjw-tile", { y: 28, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.2, stagger: 0.07, ease: "expo.out", clearProps: "clipPath,transform,opacity",
        }, 0.1)
                .fromTo(".bjw-orbit__ring svg", { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.06 }, 0.8)
        .fromTo(".bjw-step", { scaleY: 0 }, { scaleY: 1, duration: 1.4, stagger: 0.1, ease: "expo.inOut" }, 0.7)
        .fromTo(".bjw-tl__rail", { clipPath: "inset(0 100% 0 0)" }, { clipPath: (i) => (i ? "inset(0 0 0 78%)" : "inset(0 22% 0 0)"), duration: 1.6, ease: "expo.inOut" }, 0.6)
        .add(() => el.classList.add("is-on"), 1.2);

      // levels: an orb hops up the three steps, then fades out and starts again
      const steps = gsap.utils.toArray<HTMLElement>(".bjw-step");
      const orb = el.querySelector<HTMLElement>(".bjw-orb");
      const stairs = el.querySelector<HTMLElement>(".bjw-stairs");
      if (orb && stairs && steps.length) {
        const pos = (i: number) => {
          const s = steps[i], b = stairs;
          return { x: s.offsetLeft + s.offsetWidth / 2, y: s.offsetTop - b.clientTop };
        };
        const climb = gsap.timeline({ repeat: -1, repeatDelay: 0.8, paused: true });
        climb.set(orb, { x: () => pos(0).x, y: () => pos(0).y, opacity: 0, scale: 0.4 })
          .to(orb, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" })
          .call(() => steps.forEach((s, j) => s.classList.toggle("is-on", j === 0)));
        [1, 2].forEach((i) => {
          climb.to(orb, { x: () => pos(i).x, duration: 0.7, ease: "power1.inOut" }, "+=0.7")
            .to(orb, { keyframes: [{ y: () => pos(i).y - 44, ease: "power2.out" }, { y: () => pos(i).y, ease: "bounce.out" }], duration: 0.7 }, "<")
            .call(() => steps.forEach((s, j) => s.classList.toggle("is-on", j <= i)));
        });
        climb.to(orb, { scale: 1.8, opacity: 0, duration: 0.6, ease: "power2.in" }, "+=1.2")
          .call(() => steps.forEach((s) => s.classList.remove("is-on")));
        ScrollTrigger.create({ trigger: stairs, start: "top 90%", end: "bottom top", onToggle: (st) => (st.isActive ? climb.play() : climb.pause()) });
      }

      // community keys press one after another
      const keys = gsap.utils.toArray<HTMLElement>(".bjw-keys kbd");
      const press = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true });
      keys.forEach((k, i) => {
        press.call(() => k.classList.add("is-down"), [], i * 0.35)
          .call(() => { k.classList.remove("is-down"); k.classList.add("is-lit"); }, [], i * 0.35 + 0.2);
      });
      press.call(() => keys.forEach((k) => k.classList.remove("is-lit")), [], keys.length * 0.35 + 1.6);
      ScrollTrigger.create({ trigger: ".bjw-f", start: "top 95%", end: "bottom top", onToggle: (st) => (st.isActive ? press.play() : press.pause()) });

      gsap.to(".bjw-mark__in", { rotate: 6, yPercent: -4, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.2 });
    }, el);

    return () => { off(); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id="why" className="bjw" aria-labelledby="why-title">
      <span className="bjw-aurora" aria-hidden><i /><i /><i /></span>
      <span className="bjw-grain" aria-hidden />

      <div data-why-head className="bjw__head">
        <h2 id="why-title" className="vm-h2">
          More than a course. <span className="bj-em">A place to grow.</span>
        </h2>
        <p className="vm-lede">
          Learning, practising and investing sit under one roof here, with the same people guiding you through each.
        </p>
      </div>

      <div className="bjw-stage">
        <span className="bjw-mark" aria-hidden><span className="bjw-mark__in"><i /></span></span>

        <div className="bjw-grid">
          {/* A — practice: a streaming chart */}
          <article className="bjw-tile bjw-a">
            <div className="bjw-tile__head">
              <span className="bjw-glyph" aria-hidden>
                <svg viewBox="0 0 24 24"><path d="M6 6v3m0 5v4M12 4v4m0 8v4M18 7v2m0 4v4" /><rect x="4.5" y="9" width="3" height="5" rx="1" /><rect x="10.5" y="8" width="3" height="8" rx="1" /><rect x="16.5" y="9" width="3" height="4" rx="1" /></svg>
              </span>
              <span className="bjw-live-tag"><i /> Live</span>
            </div>
            <h3>{W.practice.title}</h3>
            <p>{W.practice.body}</p>
            <div className="bjw-chart">
              <canvas ref={chart} aria-hidden />
              <span className="bjw-axis" aria-hidden><i>09:15</i><i>12:00</i><i>15:30 IST</i></span>
            </div>
            <div className="bjw-foot">
              <span className="bjw-chip"><i className="bjw-dot" /> Live market sessions</span>
            </div>
          </article>

          {/* B — one roof: services orbit the mark */}
          <article className="bjw-tile bjw-b">
            <div className="bjw-b__text">
              <h3>{W.roof.title}</h3>
              <span className="bjw-sub">6 services, one team</span>
              <span className="bjw-rotator">
                <b key={svc}>{services[svc].name}</b>
              </span>
            </div>
            <div className="bjw-orbit" aria-hidden>
              <span className="bjw-orbit__track" />
              <span className="bjw-orbit__core" />
              <span className="bjw-orbit__ring">
                {services.map((s, i) => (
                  <i key={s.key} style={{ "--i": i } as React.CSSProperties} className={i === svc ? "is-on" : undefined}>
                    <span><svg viewBox="0 0 24 24"><path d={SVC_D[s.key]} /></svg></span>
                  </i>
                ))}
              </span>
            </div>
            <span className="sr-only">{W.roof.body}</span>
          </article>

          {/* C — lifetime: an endless loop */}
          <article className="bjw-tile bjw-c">
            <div className="bjw-row">
              <div>
                <h3>{W.lifetime.title}</h3>
                <span className="bjw-sub">Study material and every course update</span>
              </div>
              <span className="bjw-pill">Updates included</span>
            </div>
            <div className="bjw-tl" aria-hidden>
              <span className="bjw-tl__rail bjw-tl__rail--past" />
              <span className="bjw-tl__rail bjw-tl__rail--next" />
              <span className="bjw-tl__head"><i /></span>
              <span className="bjw-tl__cap bjw-tl__cap--l">Since you joined</span>
              <span className="bjw-tl__cap bjw-tl__cap--now">Today</span>
              <span className="bjw-tl__cap bjw-tl__cap--r">Every update after</span>
            </div>
            <p className="bjw-bigline"><span className="bjw-big">Lifetime</span><span className="bjw-big__note">access</span></p>
            <span className="sr-only">{W.lifetime.body}</span>
          </article>

          {/* D — levels: an orb climbs three steps */}
          <article className="bjw-tile bjw-d">
            <p className="bjw-bigline bjw-bigline--d"><span className="bjw-big">3</span><span className="bjw-big__note">levels, one path</span></p>
            <div className="bjw-stairs" aria-hidden>
              <span className="bjw-orb" />
              {["Beginner", "Intermediate", "Experienced"].map((l, i) => (
                <span key={l} className="bjw-step" style={{ "--h": `${38 + i * 31}%` } as React.CSSProperties}>
                  <em>0{i + 1}</em>
                  <b>{l}</b>
                </span>
              ))}
            </div>
            <div className="bjw-bottom">
              <h3>{W.levels.title}</h3>
              <p>{W.levels.body}</p>
            </div>
          </article>

          {/* E — transparent: a real switch */}
          <article className="bjw-tile bjw-e">
            <span className="bjw-glyph bjw-glyph--ring" aria-hidden>
              <svg viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 4.4 3 8.2 7 9.5 4-1.3 7-5.1 7-9.5V6l-7-3Zm-3 9 2 2 4-4" /></svg>
            </span>
            <div>
              <h3>{W.transparent.title}</h3>
              <span className="bjw-sub">{honest ? "Honest teaching, unbiased advice" : "It stays on at Berij."}</span>
            </div>
            <button
              type="button" role="switch" aria-checked={honest} aria-label="Transparency"
              className={`bjw-toggle ${honest ? "is-checked" : ""}`}
              onClick={() => {
                setHonest(false);
                window.setTimeout(() => setHonest(true), 900);
              }}
            >
              <i />
            </button>
            <span className="sr-only">{W.transparent.body}</span>
          </article>

          {/* F — mentors and network */}
          <article className="bjw-tile bjw-f">
            <span className="bjw-faces" aria-hidden>
              {["sushant", "rutuja"].map((n) => (
                <span key={n} className="bjw-face">
                  <Image src={`/media/mentors/face-${n}.webp`} alt="" width={96} height={96} unoptimized />
                </span>
              ))}
              <span className="bjw-face bjw-face--more">+</span>
            </span>
            <div>
              <h3>{W.network.title}</h3>
              <span className="bjw-sub">Alumni groups and a professional community</span>
            </div>
            <span className="bjw-keys" aria-hidden>
              <kbd>Mentors</kbd><em>+</em><kbd>Alumni</kbd><em>+</em><kbd>Community</kbd>
            </span>
            <span className="sr-only">{W.network.body}</span>
          </article>
        </div>
      </div>
    </section>
  );
}
