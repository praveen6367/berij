"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { contact, faq } from "@/content/berij";

/** FAQ: questions on the right open one at a time; a green marker on the rail follows the open one. */
export function FaqList({
  items = faq as readonly { q: string; a: string }[],
  title = <>Before you <span className="bj-em">enrol.</span></>,
  lede = "Straight answers about who the courses are for, what you\u2019ll learn and how long it takes.",
  id = "faq",
  ask = true,
}: { items?: readonly { q: string; a: string }[]; title?: React.ReactNode; lede?: string; id?: string; ask?: boolean } = {}) {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [mark, setMark] = useState({ top: 0, h: 0 });

  // move the rail marker to the open question (after its panel has finished growing)
  useLayoutEffect(() => {
    const l = list.current;
    if (!l) return;
    const place = () => {
      const item = open === null ? null : l.children[open] as HTMLElement | undefined;
      if (item) setMark({ top: item.offsetTop, h: item.offsetHeight });
      else setMark((m) => ({ ...m, h: 0 }));
    };
    place();
    const ro = new ResizeObserver(place);
    Array.from(l.children).forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [open]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.from(".bjq-side > *", { opacity: 0, y: 30, filter: "blur(10px)", duration: 1.1, stagger: 0.12 })
        .from(".bjq-item", { opacity: 0, x: 40, filter: "blur(8px)", duration: 1, stagger: 0.08 }, 0.2)
        .from(".bjq-rail", { scaleY: 0, transformOrigin: "50% 0%", duration: 1.4 }, 0.3);
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io?.disconnect(); } }, { threshold: 0.2 });
      io.observe(el);
    }, el);
    return () => { io?.disconnect(); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id={id} className="bjq" aria-labelledby={`${id}-title`}>
      <div className="bjq-side">
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="bjq-lede">{lede}</p>
        {ask && <div className="bjq-ask">
          <span className="bjq-ask__dot" aria-hidden />
          <p><b>Still unsure?</b> Ask the team directly. We&apos;re happy to talk you through which course fits.</p>
          <div className="bjq-ask__row">
            <a className="bj-btn bj-btn--light bj-btn--sm" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
            <a className="bjq-ask__tel" href={`tel:${contact.tel}`}>{contact.phone}</a>
          </div>
        </div>}
      </div>

      <div className="bjq-main">
        <span className="bjq-rail" aria-hidden>
          <i style={{ translate: `0 ${mark.top}px`, height: mark.h }} />
        </span>
        <div ref={list} className="bjq-list">
          {items.map((f, i) => {
            const on = open === i;
            const aid = `${id}-a-${i}`;
            return (
              <div key={f.q} className={`bjq-item${on ? " is-open" : ""}`}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={aid} onClick={() => setOpen(on ? null : i)}>
                    <span className="bjq-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="bjq-q">{f.q}</span>
                    <span className="bjq-plus" aria-hidden><i /><i /></span>
                  </button>
                </h3>
                <div id={aid} className="bjq-a" role="region" aria-hidden={!on}>
                  <div><p>{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
