"use client";

import Link from "next/link";
import { useState } from "react";
import { programs, type Program } from "@/content/berij";
import { ArrowIcon, BrandSpark } from "./brand";
import "@/styles/berij-course-unlock.css";

/* ==========================================================================
   Courses: three cards, the chosen one in the centre and open. The other two
   sit at the sides, frosted under a Berij seal; hovering one lets you peek
   (its details sharpen row by row while the seal steps aside), and choosing
   it glides it to the centre while the old centre card steps back. Each card
   carries a journey bar: theory, then live market practice.
   Facts come from content/berij.ts.
   ========================================================================== */

type Course = {
  key: Program["key"];
  tab: string;
  label: string;
  where: string;
  mentor: string;
  format: string;
  curriculum: string;
  href: string;
};

const META: Course[] = [
  { key: "online", tab: "Online", label: "Online course", where: "Any city", mentor: "Rutuja Desai", format: "Live online classes", curriculum: "Basic to advanced", href: "/courses/online" },
  { key: "offline", tab: "Offline", label: "Offline course", where: "Kolhapur", mentor: "Sushant Dhere", format: "Classroom, face to face", curriculum: "Basic to advanced", href: "/courses/offline" },
  { key: "mentorship", tab: "Mentorship", label: "One-to-one mentorship", where: "Online or offline", mentor: "Your personal mentor", format: "One-to-one", curriculum: "Built around your goals", href: "/courses/mentorship" },
];

const months = (n: number) => `${n} month${n === 1 ? "" : "s"}`;

/** the Berij seal that sits on a locked card; it steps aside when you peek */
function Seal() {
  return (
    <span className="cu-seal" aria-hidden>
      <BrandSpark className="cu-seal__spark" />
    </span>
  );
}

function Info() {
  return <svg className="cu-info" viewBox="0 0 16 16" aria-hidden><circle cx="8" cy="8" r="6.5" /><path d="M8 7.2v3.8M8 5v.2" /></svg>;
}

function Card({ c, p, slot, onPick }: { c: Course; p: Program; slot: "left" | "centre" | "right"; onPick: () => void }) {
  const on = slot === "centre";
  const rows: [string, string][] = [
    ["Theory", months(p.theory)],
    ["Live practice", months(p.practical)],
    ["Format", c.format],
    ["Mentor", c.mentor],
    ["Curriculum", c.curriculum],
  ];
  return (
    <article
      className={`cu-card ${on ? "is-on" : "is-side"}`}
      data-slot={slot}
      onClick={on ? undefined : onPick}
      aria-label={`${c.label}, ${p.fee}${on ? "" : ": choose to see details"}`}
    >
      <div className="cu-head">
        <span className="cu-k">{c.label}</span>
        <div className="cu-price"><b>{p.fee}</b><span>course fee</span></div>
        <div className="cu-chips">
          <span><svg viewBox="0 0 16 16" aria-hidden><circle cx="8" cy="8" r="6" /><path d="M8 4.8V8l2.2 1.4" /></svg>{months(p.theory + p.practical)}</span>
          <span><svg viewBox="0 0 16 16" aria-hidden><path d="M8 14s-4.5-4-4.5-7.3a4.5 4.5 0 0 1 9 0C12.5 10 8 14 8 14z" /><circle cx="8" cy="6.6" r="1.6" /></svg>{c.where}</span>
        </div>
        <div className="cu-journey" style={{ "--t": p.theory / (p.theory + p.practical) } as React.CSSProperties} aria-label={`${months(p.theory)} of theory, then ${months(p.practical)} of live market practice`}>
          <span className="cu-journey__bar"><i className="cu-journey__t" /><i className="cu-journey__p" /></span>
          <span className="cu-journey__keys"><span>{months(p.theory)} theory</span><span>{months(p.practical)} live practice</span></span>
        </div>
      </div>

      <ul className="cu-rows">
        {rows.map(([k, v], i) => (
          <li key={k} className="cu-row" style={{ "--i": i } as React.CSSProperties}>
            <span className="cu-row__k">{k}<Info /></span>
            <span className="cu-row__v">{v}</span>
            <svg className="cu-row__lock" viewBox="0 0 12 14" aria-hidden><path d="M3.5 6V4.5a2.5 2.5 0 0 1 5 0V6" /><rect x="2" y="6" width="8" height="6.5" rx="1.6" /></svg>
          </li>
        ))}
      </ul>
      <Seal />

      <div className="cu-foot">
        {on ? (
          <>
            <a className="cu-btn cu-btn--go" href={p.enrol} target="_blank" rel="noopener">Enrol now <ArrowIcon /></a>
            <Link className="cu-more" href={c.href}>See the full course</Link>
          </>
        ) : (
          <>
            <button type="button" className="cu-btn cu-btn--unlock" onClick={(e) => { e.stopPropagation(); onPick(); }}>
              Choose {c.tab === "Mentorship" ? "mentorship" : `${c.tab.toLowerCase()} course`}
            </button>
            <span className="cu-note">Hover to peek · choose to see it all</span>
          </>
        )}
      </div>
    </article>
  );
}

export function CourseUnlock() {
  const [picked, setPicked] = useState<Program["key"]>("offline");
  const order = META.map((m) => m.key);
  const rest = order.filter((k) => k !== picked);
  const slotOf = (k: Program["key"]) => (k === picked ? "centre" : k === rest[0] ? "left" : "right");
  const idx = order.indexOf(picked);

  return (
    <section className="cu" aria-labelledby="cu-title">
      <div className="cu-headline">
        <h2 id="cu-title">Choose how you <span className="bj-em">learn the market.</span></h2>
        <p>Three ways to learn with Berij. Pick one to see what&rsquo;s included.</p>
      </div>

      <div className="cu-tabs" role="tablist" aria-label="Choose a course" style={{ "--idx": idx } as React.CSSProperties}>
        <span className="cu-tabs__pill" aria-hidden />
        {META.map((m) => {
          const p = programs.find((x) => x.key === m.key)!;
          return (
            <button key={m.key} type="button" role="tab" aria-selected={picked === m.key} className={picked === m.key ? "is-on" : ""} onClick={() => setPicked(m.key)}>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 8.4l2.8 2.8 6.2-6.4" /></svg>
              {m.tab}<small>{p.fee}</small>
            </button>
          );
        })}
      </div>

      <div className="cu-stage">
        {META.map((m) => (
          <Card key={m.key} c={m} p={programs.find((x) => x.key === m.key)!} slot={slotOf(m.key)} onPick={() => setPicked(m.key)} />
        ))}
      </div>
      <p className="cu-risk">The market carries risk. We teach you to respect it.</p>
    </section>
  );
}
