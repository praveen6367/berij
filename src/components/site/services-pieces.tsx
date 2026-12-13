"use client";

import { SceneArt } from "./iso-art";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HOW_WE_WORK, SERVICES, type IconKey } from "@/content/site";

const GOALS: { g: string; k: string }[] = [
  { g: "A plan for all of my money", k: "advisory" },
  { g: "Grow my savings steadily", k: "funds" },
  { g: "Protect my family and health", k: "insurance" },
  { g: "Invest before a company lists", k: "unlisted" },
  { g: "Watch how traders decide", k: "live" },
];

/** Hero side: start from a goal, see the service that fits it. */
export function GoalRouter() {
  const [i, setI] = useState(0);
  const s = SERVICES.find((x) => x.key === GOALS[i].k)!;
  return (
    <div className="gr">
      <span className="gr-head">What are you looking for?</span>
      <div className="gr-goals" role="tablist" aria-label="Goals">
        {GOALS.map((x, j) => (
          <button key={x.k} type="button" role="tab" aria-selected={i === j} className={i === j ? "is-on" : ""} onClick={() => setI(j)} onMouseEnter={() => setI(j)}>
            {x.g}
          </button>
        ))}
      </div>
      <Link href={`/services/${s.slug}`} className="gr-card" role="tabpanel" key={s.key}>
        <span className="gr-art" aria-hidden><SceneArt k={s.icon as IconKey} /></span>
        <span className="gr-t">
          <b>{s.name}</b>
          <span>{s.forWho}</span>
        </span>
        <span className="gr-go" aria-hidden>→</span>
      </Link>
    </div>
  );
}

const ICONS: IconKey[] = ["mail", "person", "help", "chart"];
const STEPS = HOW_WE_WORK.map((h, i) => ({ ...h, icon: ICONS[i] }));
/** an example sheet; each line appears at the step that produces it */
const SHEET: { at: number; k: string; v: string }[] = [
  { at: 0, k: "Where you are", v: "Salaried, some savings in the bank" },
  { at: 0, k: "What worries you", v: "Not knowing where to start" },
  { at: 1, k: "Goal", v: "Child's education" },
  { at: 1, k: "Time horizon", v: "12 years" },
  { at: 1, k: "Comfort with ups and downs", v: "Moderate" },
  { at: 2, k: "Options discussed", v: "Each with its risks, in writing" },
  { at: 3, k: "Next review", v: "When markets or your life change" },
];

/** How we work: steps on the left, the plan they produce filling in on the right. */
export function PlanSteps() {
  const [on, setOn] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const steps = Array.from(root.current?.querySelectorAll<HTMLElement>(".ps-step") ?? []);
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = window.innerHeight * 0.55;
      let k = 0;
      steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) k = i; });
      setOn(k);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="ps" ref={root}>
      <ol className="ps-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} data-i={i} className={`ps-step${i <= on ? " is-done" : ""}${i === on ? " is-on" : ""}`}>
            <button type="button" onClick={() => setOn(i)} aria-current={i === on ? "step" : undefined}>
              <span className="ps-dot" aria-hidden>{i < on ? "✓" : i + 1}</span>
              <span className="ps-t"><b>{s.title}</b><span>{s.body}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="ps-sheet-wrap">
        <div className="ps-sheet" aria-live="polite">
          <div className="ps-sheet__head">
            <span className="ps-sheet__art" aria-hidden><SceneArt k={STEPS[on].icon} /></span>
            <span><b>Your plan, written down</b><small>An example of what we note together</small></span>
          </div>
          <dl>
            {SHEET.map((r) => (
              <div key={r.k} className={r.at <= on ? "is-in" : ""}>
                <dt>{r.k}</dt>
                <dd>{r.at <= on ? r.v : <i aria-hidden />}</dd>
              </div>
            ))}
          </dl>
          <div className="ps-sheet__bar" aria-hidden><i style={{ width: `${((on + 1) / STEPS.length) * 100}%` }} /></div>
          <span className="ps-sheet__foot">Step {on + 1} of {STEPS.length} · {STEPS[on].title}</span>
        </div>
      </div>
    </div>
  );
}
