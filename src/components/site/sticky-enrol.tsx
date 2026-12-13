"use client";

import { useEffect, useState } from "react";

/** A slim enrol bar that rises once the hero has scrolled away, and steps aside for the closing CTA. */
export function StickyEnrol({ title, fee, mode, href }: { title: string; fee: string; mode: string; href: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".bp-hero");
    const end = document.querySelector(".bjz");
    let past = false, near = false;
    const set = () => setOn(past && !near);
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.target === hero) past = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === end) near = e.isIntersecting;
      }
      set();
    });
    if (hero) io.observe(hero);
    if (end) io.observe(end);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`bp-enrolbar ${on ? "is-on" : ""}`} inert={!on}>
      <span className="bp-enrolbar__t"><b>{title}</b><span>{mode}</span></span>
      <span className="bp-enrolbar__fee">{fee}</span>
      <a className="bj-btn bj-btn--sm" href={href} target="_blank" rel="noopener noreferrer">Enrol now</a>
    </div>
  );
}
