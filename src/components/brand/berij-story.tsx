"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * "From first search to confident trader" — an auto-playing motion reel after the hero.
 *
 * One continuous canvas: six stations sit along a looping journey path over soft
 * brand-green light. A camera glides from station to station (pan only — no cuts,
 * fades or zooms); glass cards come alive as the camera arrives and settle back as
 * it moves on. Plays only while on screen; loops; one still frame for reduced motion.
 * Facts (prices, structure, mentors) are Berij's own.
 */

type Pt = { x: number; y: number };

/** station centres on the 2800×1500 canvas — a closed loop: right along the top, back along the bottom */
const ST: Pt[] = [
  { x: 560, y: 420 },
  { x: 1420, y: 330 },
  { x: 2280, y: 460 },
  { x: 2240, y: 1090 },
  { x: 1380, y: 1170 },
  { x: 520, y: 1070 },
];
const WORLD = { w: 2800, h: 1500 };
const BOX = { w: 1000, h: 600 };

/** the floor of every scene sits this far below its centre; the wire IS that floor line */
const FLOOR = 200;
const RUN = 400; // how far the floor runs flat under a scene before it bends away
const anchor = (p: Pt): Pt => ({ x: p.x, y: p.y + FLOOR });

/** one stretch of floor: flat out of a scene, a smooth bend, flat into the next */
const seg = (p: Pt, q: Pt) => {
  const a = anchor(p), b = anchor(q);
  const dx = b.x - a.x;
  if (Math.abs(dx) > 400) {
    const d = Math.sign(dx);
    const x1 = a.x + RUN * d, x2 = b.x - RUN * d, mid = (x2 - x1) / 2;
    return `M${a.x} ${a.y} H${x1} C${x1 + mid} ${a.y} ${x2 - mid} ${b.y} ${x2} ${b.y} H${b.x}`;
  }
  // turning a corner at the canvas edge: out, a rounded loop down (or up), back in
  const d = a.x > WORLD.w / 2 ? 1 : -1;
  const x1 = a.x + RUN * d, r = Math.abs(b.y - a.y) / 2;
  return `M${a.x} ${a.y} H${x1} C${x1 + r * 1.1 * d} ${a.y} ${x1 + r * 1.1 * d} ${b.y} ${b.x + RUN * d} ${b.y} H${b.x}`;
};
const SEGS = ST.map((p, i) => seg(p, ST[(i + 1) % ST.length]));

export function BerijStory() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current;
    const fr = frame.current;
    if (!section || !fr) return;
    const world = fr.querySelector<HTMLElement>(".bjs-world")!;
    const glow = fr.querySelector<HTMLElement>(".bjs-glow")!;
    const stations = Array.from(fr.querySelectorAll<HTMLElement>(".bjs-st"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- camera ----
    let s = 1;
    let phone = false;
    const measure = () => {
      const w = fr.clientWidth, h = fr.clientHeight;
      phone = w < 700;
      s = phone ? Math.min(0.86, (w - 28) / 470) : Math.min(1.12, w / 1120, h / 640);
    };
    /** where the camera looks for station i: its centre, or on phones its main card */
    const focus = (i: number): Pt => {
      if (!phone) return { x: ST[i].x, y: ST[i].y - 10 };
      // frame the union of the station's main pieces
      const els = Array.from(stations[i].querySelectorAll<HTMLElement>(".bjs-main"));
      const top = Math.min(...els.map((e) => e.offsetTop));
      const bottom = Math.max(...els.map((e) => e.offsetTop + e.offsetHeight));
      const left = Math.min(...els.map((e) => e.offsetLeft));
      const right = Math.max(...els.map((e) => e.offsetLeft + e.offsetWidth));
      return { x: ST[i].x - BOX.w / 2 + (left + right) / 2, y: ST[i].y - BOX.h / 2 + (top + bottom) / 2 + 20 };
    };
    const camX = (i: number) => fr.clientWidth / 2 - focus(i).x * s;
    const camY = (i: number) => fr.clientHeight / 2 - focus(i).y * s;
    const place = (i: number) => {
      gsap.set(world, { x: camX(i), y: camY(i), scale: s, transformOrigin: "0 0" });
      gsap.set(glow, { x: camX(i) * 0.3, y: camY(i) * 0.3 });
    };

    measure();
    if (reduce) {
      fr.classList.add("is-still");
      place(1);
      const ro = new ResizeObserver(() => { measure(); place(1); });
      ro.observe(fr);
      return () => ro.disconnect();
    }

    let tl: gsap.core.Timeline | null = null;
    let ctx: gsap.Context | null = null;
    let visible = false;

    const build = () => {
      ctx = gsap.context(() => {
        const q = <T extends Element = HTMLElement>(sel: string, el: Element = fr) => Array.from(el.querySelectorAll<T>(sel));
        const one = <T extends Element = HTMLElement>(sel: string, el: Element = fr) => el.querySelector<T>(sel)!;
        const cursor = one(".bjs-cursor");
        const ripple = one(".bjs-cursor__ripple");
        const lit = q<SVGPathElement>(".bjs-path__lit");
        const nodes = q(".bjs-node");
        const traveller = one(".bjs-traveller");

        // where an element is on the canvas (unscaled)
        const at = (el: Element, fx = 0.5, fy = 0.5): Pt => {
          const w = world.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          return { x: (r.left - w.left + r.width * fx) / s, y: (r.top - w.top + r.height * fy) / s };
        };

        const details = (i: number) => q(".bjs-d", stations[i]);
        const reset = (i: number) => {
          const st = stations[i];
          q(".is-on, .is-done, .is-hot", st).forEach((e) => e.classList.remove("is-on", "is-done", "is-hot"));
          gsap.set(details(i), { autoAlpha: 0, y: 14 });
          if (i === 0) one(".bjs-typed", st).textContent = "";
          if (i === 1) one(".bjs-enrol span", st).textContent = "Enrol now";
          if (i === 2) gsap.set(one(".bjs-theory__bar i", st), { scaleX: 0 });
          if (i === 3) { gsap.set(q(".bjs-candle", st), { scaleY: 0 }); gsap.set(one(".bjs-support", st), { scaleX: 0 }); }
          if (i === 4) one(".bjs-block span", st).textContent = "Report & block";
        };
        stations.forEach((_, i) => reset(i));
        gsap.set(lit, { strokeDashoffset: 1 });
        place(5);
        gsap.set(traveller, { x: anchor(ST[5]).x, y: anchor(ST[5]).y });
        gsap.set(cursor, { x: ST[5].x + 160, y: ST[5].y + 180, autoAlpha: 1 });

        const t = gsap.timeline({ repeat: -1, paused: true, defaults: { ease: "power3.out" } });
        const PAN = 1.9;

        const show = (els: Element | Element[], pos?: number | string, stagger = 0.12) =>
          t.to(els, { autoAlpha: 1, y: 0, duration: 0.75, stagger, ease: "expo.out" }, pos);
        const move = (el: Element, fx = 0.5, fy = 0.5, duration = 0.95) =>
          t.to(cursor, { x: () => at(el, fx, fy).x, y: () => at(el, fx, fy).y, duration, ease: "power2.inOut" });
        const click = () => {
          t.to(cursor, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" });
          t.fromTo(ripple, { scale: 0.2, autoAlpha: 0.6 }, { scale: 2, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, "<");
        };
        const call = (fn: () => void, pos?: number | string) => t.call(fn, undefined, pos);
        const hold = (d: number) => t.to({}, { duration: d });

        const scripts: Array<(st: HTMLElement) => void> = [
          // 1 — find
          (st) => {
            const typed = one(".bjs-typed", st);
            const text = "stock market course in kolhapur";
            const p = { n: 0 };
            t.to(p, { n: text.length, duration: 1.5, ease: "none", onStart: () => { p.n = 0; }, onUpdate: () => { typed.textContent = text.slice(0, Math.round(p.n)); } });
            show(q(".bjs-result", st), ">0.1", 0.13);
            const pick = q(".bjs-result", st)[1];
            move(pick, 0.84, 0.5);
            call(() => pick.classList.add("is-hot"));
            click();
            hold(0.9);
          },
          // 2 — enrol
          (st) => {
            const btn = one(".bjs-enrol", st);
            move(btn, 0.5, 0.55);
            click();
            call(() => { btn.classList.add("is-done"); one("span", btn).textContent = "Enrolled"; });
            show(details(1), ">0.1");
            hold(1.4);
          },
          // 3 — learn
          (st) => {
            show(details(2));
            const ticks = q(".bjs-check", st);
            const begin = t.duration();
            t.to(one(".bjs-theory__bar i", st), { scaleX: 1, duration: ticks.length * 0.55, ease: "none" }, begin);
            ticks.forEach((tk, k) => t.call(() => tk.classList.add("is-done"), undefined, begin + 0.4 + k * 0.55));
            move(ticks[ticks.length - 1], 0.9, 0.5, 1.1);
            hold(1.2);
          },
          // 4 — practise
          (st) => {
            t.to(q(".bjs-candle", st), { scaleY: 1, duration: 0.32, stagger: 0.08, ease: "back.out(1.7)" });
            t.to(one(".bjs-support", st), { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, ">-0.3");
            show(details(3), "<0.3", 0.5);
            move(one(".bjs-msg--me", st), 0.7, 0.5, 1);
            hold(1.1);
          },
          // 5 — stay safe
          (st) => {
            show(details(4), undefined, 0.2);
            const btn = one(".bjs-block", st);
            move(btn, 0.5, 0.55);
            click();
            call(() => { btn.classList.add("is-done"); one("span", btn).textContent = "Blocked"; });
            hold(1.3);
          },
          // 6 — grow
          (st) => {
            show(details(5), undefined, 0.16);
            move(one(".bjs-cert__name", st), 0.92, 1.4, 1.2);
            hold(1.8);
          },
        ];

        stations.forEach((st, i) => {
          const prev = (i + stations.length - 1) % stations.length;
          const label = `s${i}`;
          const main = st.querySelector(".bjs-main")!;
          t.addLabel(label);
          // the camera glides; the light behind drifts slower for depth
          t.to(world, { x: () => camX(i), y: () => camY(i), duration: PAN, ease: "power3.inOut" }, label);
          t.to(glow, { x: () => camX(i) * 0.3, y: () => camY(i) * 0.3, duration: PAN, ease: "power3.inOut" }, label);
          // the cursor travels with it
          t.to(cursor, { x: () => at(main, 0.62, 0.8).x, y: () => at(main, 0.62, 0.8).y, duration: PAN, ease: "power3.inOut" }, label);
          // the station we leave settles back to its resting state
          t.to(details(prev), { autoAlpha: 0, y: 14, duration: 0.45, ease: "power1.out" }, label);
          call(() => reset(prev), `${label}+=0.5`);
          call(() => nodes.forEach((n, k) => n.classList.toggle("is-on", k === i)), `${label}+=${PAN * 0.6}`);
          // the floor between the two scenes draws in, and a marker rides along it with the camera
          const path = lit[prev];
          t.to(path, { strokeDashoffset: 0, duration: PAN, ease: "power3.inOut" }, label);
          const ride = { p: 0 };
          t.fromTo(ride, { p: 0 }, {
            p: 1, duration: PAN, ease: "power3.inOut", immediateRender: false,
            onUpdate: () => { const len = path.getTotalLength(); const pt = path.getPointAtLength(ride.p * len); gsap.set(traveller, { x: pt.x, y: pt.y }); },
          }, label);
          if (i === 0) {
            // a new lap: once home, the drawn floor quietly fades and starts again
            t.to(lit, { opacity: 0, duration: 0.9, ease: "power1.inOut" }, `${label}+=${PAN + 0.2}`);
            t.set(lit, { strokeDashoffset: 1, opacity: 1 }, `${label}+=${PAN + 1.15}`);
          }
          // the station's own script starts just before the camera settles
          t.to({}, { duration: 0.01 }, `${label}+=${PAN - 0.25}`);
          scripts[i](st);
        });

        tl = t;
      }, fr);
    };

    build();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) tl?.play(); else tl?.pause();
    }, { threshold: 0.25 });
    io.observe(fr);

    let raf = 0;
    let lastW = fr.clientWidth;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (Math.abs(fr.clientWidth - lastW) < 2) return;
        lastW = fr.clientWidth;
        tl?.kill();
        ctx?.revert();
        measure();
        build();
        if (visible) tl?.play();
      });
    });
    ro.observe(fr);

    // replay: start the whole story again from the first scene
    const replay = fr.querySelector<HTMLButtonElement>(".bjs-replay")!;
    const onReplay = () => {
      tl?.kill();
      ctx?.revert();
      measure();
      build();
      tl?.play();
    };
    replay.addEventListener("click", onReplay);

    return () => { io.disconnect(); ro.disconnect(); replay.removeEventListener("click", onReplay); cancelAnimationFrame(raf); tl?.kill(); ctx?.revert(); };
  }, []);

  return (
    <section ref={root} className="bjs" aria-labelledby="bjs-title">
      <div className="bjs__head">
        <h2 id="bjs-title" className="bjs__title">From first search to <span className="bj-em">confident trader.</span></h2>
        <p className="bjs__sub">How a Berij learner grows: find the right course, learn the theory, practise in the live market with a mentor, and learn to spot the promises that are too good to be true.</p>
      </div>

      <div ref={frame} className="bjs__frame">
        <div className="bjs-glow" aria-hidden><i /><i /><i /><i /></div>
        <div className="bjs-world" aria-hidden style={{ width: WORLD.w, height: WORLD.h }}>
          <svg className="bjs-path" viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} width={WORLD.w} height={WORLD.h}>
            {SEGS.map((d, i) => <path key={`b${i}`} d={d} className="bjs-path__base" />)}
            {SEGS.map((d, i) => <path key={`l${i}`} d={d} className="bjs-path__lit" pathLength={1} />)}
          </svg>
          {ST.map((p, i) => <span key={i} className="bjs-node" style={{ left: p.x, top: p.y + FLOOR }}><i /></span>)}
          <span className="bjs-traveller"><i /></span>

          {/* 1 — find */}
          <Station i={0}>
            <div className="bjs-glass bjs-main bjs-search" style={{ left: 270, top: 118, width: 460 }}>
              <SearchIcon />
              <span className="bjs-typed" />
              <span className="bjs-caret" />
            </div>
            <div className="bjs-results bjs-main" style={{ left: 270, top: 196, width: 460 }}>
              <Result title="Stock Market Course · Offline" sub="Kolhapur classroom · Sushant Dhere" price="₹35,000" />
              <Result title="Stock Market Course · Online" sub="Live online batch · Rutuja Desai" price="₹25,000" />
              <Result title="One-to-one Mentorship" sub="3 months theory + 9 months practical" price="₹1,70,000" />
            </div>
          </Station>

          {/* 2 — enrol */}
          <Station i={1}>
            <div className="bjs-glass bjs-main bjs-course" style={{ left: 250, top: 74, width: 390 }}>
              <div className="bjs-course__top"><span className="bjs-pill">Live online batch</span><b className="bjs-num">₹25,000</b></div>
              <h3 className="bjs-course__title">Stock Market Course</h3>
              <div className="bjs-person">
                <Avatar src="/media/mentors/face-rutuja.webp" size={46} />
                <div><b>Rutuja Desai</b><span>Co-founder &amp; CEO</span></div>
              </div>
              <div className="bjs-plan"><i>01</i><span><b>1 month</b> of theory</span></div>
              <div className="bjs-plan"><i>02</i><span><b>3 months</b> practical in the live market</span></div>
              <span className="bjs-btn bjs-enrol"><i className="bjs-btn__shine" aria-hidden /><span>Enrol now</span><Tick /></span>
            </div>
            <div className="bjs-glass bjs-d bjs-toast" style={{ left: 672, top: 236, width: 270 }}>
              <span className="bjs-toast__icon"><Tick /></span>
              <div><b>Welcome to Berij</b><span>Your batch details are on the way.</span></div>
              <em>now</em>
            </div>
          </Station>

          {/* 3 — learn */}
          <Station i={2}>
            <div className="bjs-glass bjs-main bjs-theory" style={{ left: 214, top: 96, width: 410 }}>
              <div className="bjs-theory__head"><b>Month 1 · Theory</b><span className="bjs-num">4 modules</span></div>
              <div className="bjs-theory__bar"><i /></div>
              {["How the stock market works", "Reading price charts", "Risk management basics", "Spotting fake tips and schemes"].map((l) => (
                <div key={l} className="bjs-check"><Tick /><span>{l}</span></div>
              ))}
            </div>
            <div className="bjs-glass bjs-d bjs-live" style={{ left: 660, top: 150, width: 236 }}>
              <Avatar src="/media/mentors/face-sushant.webp" size={84} live />
              <b>Sushant Dhere</b>
              <span>Founder &amp; Director</span>
              <span className="bjs-live__tag"><i />Live class</span>
            </div>
          </Station>

          {/* 4 — practise */}
          <Station i={3}>
            <div className="bjs-glass bjs-main bjs-chart" style={{ left: 170, top: 54, width: 490, height: 300 }}>
              <div className="bjs-chart__head"><b>Practical · live market</b><span>Practice session</span></div>
              <Candles />
              <span className="bjs-support-tag">Support</span>
            </div>
            <div className="bjs-chat" style={{ left: 560, top: 316, width: 340 }}>
              <div className="bjs-d bjs-msg bjs-msg--mentor">
                <Avatar src="/media/mentors/face-sushant.webp" size={38} />
                <p className="bjs-glass">Wait for the price to hold support before you act.</p>
              </div>
              <div className="bjs-d bjs-msg bjs-msg--me"><p>Got it. Plan written, stop-loss set.</p></div>
            </div>
          </Station>

          {/* 5 — stay safe */}
          <Station i={4}>
            <div className="bjs-glass bjs-main bjs-scam" style={{ left: 214, top: 92, width: 410 }}>
              <div className="bjs-scam__head"><span className="bjs-unknown">?</span><div><b>Unknown number</b><span>New message</span></div></div>
              <p className="bjs-scam__text">“Guaranteed 30% returns every month! Pay to join our VIP tips group today.”</p>
              <div className="bjs-d bjs-flag"><Warn /> Red flag: no one can guarantee returns</div>
              <span className="bjs-btn bjs-btn--dark bjs-block"><i className="bjs-btn__shine" aria-hidden /><span>Report &amp; block</span><Tick /></span>
            </div>
            <div className="bjs-glass bjs-d bjs-shield" style={{ left: 662, top: 132, width: 222 }}>
              <Shield />
              <b>Knowledge protects.</b>
              <span>Learn the market, question every promise.</span>
            </div>
          </Station>

          {/* 6 — grow */}
          <Station i={5}>
            <div className="bjs-glass bjs-main bjs-cert" style={{ left: 280, top: 64, width: 440 }}>
              <Spark />
              <span className="bjs-cert__kicker">Certificate of completion</span>
              <b className="bjs-cert__name">Stock Market Course</b>
              <span className="bjs-cert__for">Awarded on course completion · Berij Financial Services</span>
              <div className="bjs-cert__sign">
                <span><Avatar src="/media/mentors/face-sushant.webp" size={30} />Sushant Dhere</span>
                <span><Avatar src="/media/mentors/face-rutuja.webp" size={30} />Rutuja Desai</span>
              </div>
            </div>
            <p className="bjs-d bjs-motto" style={{ top: 410 }}>Confident. Independent. <span className="bj-em">Informed.</span></p>
          </Station>

          <div className="bjs-cursor">
            <span className="bjs-cursor__ripple" />
            <svg viewBox="0 0 24 24"><path d="M4 2.5 19.5 12 12.4 13.6 9.3 20.6Z" /></svg>
          </div>
        </div>
        <button type="button" className="bjs-replay" aria-label="Replay the story">
          <svg viewBox="0 0 24 24"><path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4" /><path d="M4 3.5v4h4" /></svg>
        </button>
      </div>

    </section>
  );
}

/* ---------- pieces ---------- */

/** faint line drawings behind each scene (1000×600, drawn standing on y=530 and lifted 30px so they stand on the wire at y=500) */
function Scenery({ i }: { i: number }) {
  const art = [
    // 1 — the city: where the search begins
    <g key="city">
      <path d="M40 530V300h96v230M58 330h60M58 360h60M58 390h60M58 420h60M58 450h60M58 480h60" />
      <path d="M150 530V220h120v310M172 250h76M172 280h76M172 310h76M172 340h76M172 370h76M172 400h76M172 430h76M172 460h76M210 220v-40h20v40" />
      <path d="M286 530V380h70v150M300 404h42M300 430h42" />
      <path d="M770 530V330h90v200M786 356h58M786 386h58M786 416h58M786 446h58" />
      <path d="M876 530V240l50-34 50 34v290M894 270h64M894 300h64M894 330h64M894 360h64M894 390h64M894 420h64" />
      <path d="M720 530V420M712 420h16M720 420c0-40 30-60 30-60" />
      <circle cx="850" cy="150" r="30" />
      <path d="M380 530c0-36 18-58 36-58s36 22 36 58M416 472v58" />
    </g>,
    // 2 — a study at home: window, lamp, desk
    <g key="study">
      <path d="M90 90h220v280H90zM200 90v280M90 230h220M70 80h260M80 80v300M320 80v300" />
      <path d="M60 470h330M90 470v60M360 470v60M120 470v-56h90v56M150 414l18-26 24 26" />
      <path d="M700 530V300M660 300h80l-14-56h-52zM670 530h60" />
      <path d="M780 470h180M800 470v60M940 470v60M830 470v-40h70v40M840 430l20-34h10l20 34" />
      <path d="M790 120h150v110H790zM800 130l40 50 30-30 60 60" />
    </g>,
    // 3 — the classroom: board, pendant lights, shelf
    <g key="class">
      <path d="M300 60h400v190H300zM320 210l70-60 60 30 80-80 70 50 70-60M480 250v40M520 250v40" />
      <path d="M150 0v70M126 70h48l-10 26h-28zM850 0v70M826 70h48l-10 26h-28z" />
      <path d="M40 260h120v270H40zM40 340h120M40 420h120M56 260v80M76 270v70M96 260v80M60 360v60M86 350v70M110 360v60" />
      <path d="M840 530V420h120v110M820 420h160M860 420v-50h80v50" />
    </g>,
    // 4 — the practice desk: two screens, plant, mug
    <g key="desk">
      <path d="M40 470h920M70 470v60M930 470v60" />
      <path d="M690 290h250v160H690zM700 300h230v140H700zM815 450v20M780 470h70" />
      <path d="M720 410l30-40 26 20 40-56 34 24 40-50" />
      <path d="M90 470c0-70 14-120 40-150M130 320c-36-10-58-38-62-70 34 6 56 32 62 70M130 320c12-34 40-56 74-56-6 34-34 54-74 56M130 370c-26-24-60-30-88-18 22 20 54 28 88 18" />
      <path d="M70 470h110l-12-52H82z" />
      <path d="M600 470v-34h34v34M634 446c14 0 14 18 0 18" />
    </g>,
    // 5 — evening at home: sofa, lamp, a phone buzzing
    <g key="home">
      <path d="M40 530V380c0-20 16-30 36-30h220c20 0 36 10 36 30v150M40 440h292M76 350v-60h184v60M40 530h292" />
      <path d="M760 530V240M720 240h80l-16-60h-48zM736 530h48" />
      <path d="M820 110h130v170H820zM840 250l30-40 24 22 30-46 26 40" />
      <path d="M850 530v-80h120v80M840 450h140" />
      <path d="M130 70h140v100H130zM150 150l30-40 30 24 40-44" />
    </g>,
    // 6 — the milestone: shelf with a trophy, big plant, framed certificate
    <g key="grow">
      <path d="M60 530c0-120 30-200 80-250M140 280c-60-6-96-46-100-96 52 10 90 46 100 96M140 280c22-56 70-90 124-88-12 54-60 86-124 88M140 380c-40-40-96-52-140-30 34 34 86 46 140 30M140 400c40-30 92-34 132-10-34 26-84 34-132 10" />
      <path d="M60 530h160l-16-70H76z" />
      <path d="M800 200h180M800 300h180M840 200v-50h36v50M836 150c-30 0-30-40 0-40M880 150c30 0 30-40 0-40M846 110h24v-20h-24zM900 300v-60h50v60" />
      <path d="M820 380h150v110H820zM836 396h118v78H836z" />
    </g>,
  ];
  return (
    <svg className="bjs-scene-art" viewBox="0 0 1000 600" width={1000} height={600} aria-hidden>
      {art[i]}
    </svg>
  );
}

function Station({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <div className="bjs-st" style={{ left: ST[i].x - BOX.w / 2, top: ST[i].y - BOX.h / 2, width: BOX.w, height: BOX.h }}>
      <Scenery i={i} />
      {children}
    </div>
  );
}

/** a face inside a circle inside a circle: spinning gradient ring, glass gap, slowly breathing portrait */
function Avatar({ src, size, live = false }: { src: string; size: number; live?: boolean }) {
  return (
    <span className={`bjs-ava${live ? " bjs-ava--live" : ""}`} style={{ "--ava": `${size}px` } as React.CSSProperties}>
      <span className="bjs-ava__ring" />
      <span className="bjs-ava__face"><Image src={src} alt="" width={160} height={160} unoptimized /></span>
      {live && <span className="bjs-ava__pulse" />}
    </span>
  );
}

function Result({ title, sub, price }: { title: string; sub: string; price: string }) {
  return (
    <div className="bjs-glass bjs-d bjs-result">
      <span className="bjs-mark"><Spark /></span>
      <div><b>{title}</b><span>{sub}</span></div>
      <em className="bjs-num">{price}</em>
    </div>
  );
}

function Candles() {
  // a calm, made-up practice chart: dips to a level, holds it, recovers
  const c = [
    [62, 70, 50, 74], [70, 64, 60, 76], [64, 56, 52, 68], [56, 48, 44, 60], [48, 45, 40, 52], [45, 50, 41, 54],
    [50, 46, 42, 53], [46, 53, 43, 57], [53, 60, 51, 63], [60, 58, 54, 64], [58, 66, 56, 69], [66, 72, 63, 75],
  ];
  const y = (v: number) => 210 - v * 2.4;
  return (
    <svg className="bjs-candles" viewBox="0 0 400 200" preserveAspectRatio="none">
      {[50, 100, 150].map((g) => <line key={g} x1="0" x2="400" y1={g} y2={g} className="bjs-grid" />)}
      <line className="bjs-support" x1="0" x2="400" y1={y(41)} y2={y(41)} />
      {c.map(([o, cl, lo, hi], i) => {
        const x = 18 + i * 31.5;
        const up = cl >= o;
        const top = y(Math.max(o, cl));
        const h = Math.max(3, Math.abs(y(o) - y(cl)));
        return (
          <g key={i} className={`bjs-candle ${up ? "is-up" : "is-down"}`} style={{ transformOrigin: `${x}px ${(y(lo) + y(hi)) / 2}px` }}>
            <line x1={x} x2={x} y1={y(hi)} y2={y(lo)} />
            <rect x={x - 7} y={top} width="14" height={h} rx="2" />
          </g>
        );
      })}
    </svg>
  );
}

const SearchIcon = () => (
  <svg className="bjs-search__icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
);
const Tick = () => (
  <svg className="bjs-tick" viewBox="0 0 24 24"><path d="m5 12.5 4.2 4.2L19 7" /></svg>
);
const Warn = () => (
  <svg viewBox="0 0 24 24" className="bjs-warn"><path d="M12 3.5 22 20H2Z" /><path d="M12 10v4.5M12 17.2v.3" /></svg>
);
const Shield = () => (
  <svg viewBox="0 0 48 48" className="bjs-shield__icon"><path d="M24 4 40 10v12c0 10-7 18-16 22C15 40 8 32 8 22V10Z" /><path d="m17 24 5 5 10-11" /></svg>
);
const Spark = () => (
  <svg viewBox="0 0 24 24" className="bjs-spark"><path d="M12 1.5c.6 5.6 3.9 8.9 9.5 9.5v1c-5.6.6-8.9 3.9-9.5 9.5h-1c-.6-5.6-3.9-8.9-9.5-9.5v-1C7.1 10.4 10.4 7.1 11 1.5Z" /></svg>
);
