"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Course } from "@/content/site";

type Where = "kolhapur" | "anywhere" | null;
type How = "batch" | "one" | null;

/** The comparison table, with two questions on top that point at the right column. */
export function CourseCompare({ courses }: { courses: Course[] }) {
  const [where, setWhere] = useState<Where>(null);
  const [how, setHow] = useState<How>(null);
  const pick = how === "one" ? "mentorship" : how === "batch" && where ? (where === "kolhapur" ? "offline" : "online") : null;
  const hi = (k: string) => (pick === k ? " is-pick" : pick ? " is-dim" : "");
  const match = courses.find((c) => c.key === pick);
  const q = <T extends string>(val: T | null, set: (v: T) => void, opts: [T, string][]) =>
    opts.map(([v, l]) => (
      <button key={v} type="button" aria-pressed={val === v} className={val === v ? "is-on" : ""} onClick={() => set(v)}>{l}</button>
    ));
  return (
    <div data-reveal>
      <div className="cc-find">
        <div className="cc-q">
          <span>How do you want to learn?</span>
          <div role="group" aria-label="How do you want to learn">{q(how, setHow, [["batch", "With a batch, over 4 months"], ["one", "One-to-one, over a year"]])}</div>
        </div>
        <div className={`cc-q${how === "one" ? " is-skip" : ""}`}>
          <span>Where will you learn?</span>
          <div role="group" aria-label="Where will you learn">{q(where, setWhere, [["kolhapur", "In Kolhapur"], ["anywhere", "From another city"]])}</div>
        </div>
        <div className={`cc-ans${match ? " is-on" : ""}`} aria-live="polite">
          {match ? (
            <>
              <span key={match.key}><small>Best match</small><b>{match.key === "mentorship" ? match.title : match.batch}</b></span>
              <Link className="bj-btn bj-btn--sm" href={`/courses/${match.slug}`}>View course</Link>
            </>
          ) : (
            <span><small>Best match</small><b className="is-wait">Answer {how ? "one more" : "two quick"} question{how ? "" : "s"}</b></span>
          )}
        </div>
      </div>
      <div className="bp-scroll">
        <table className="bp-compare cc-table">
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Detail</span></th>
              {courses.map((c) => (
                <th key={c.key} scope="col" className={hi(c.key)}>
                  <span className="bp-compare__img"><Image src={c.image} alt="" fill sizes="240px" />{pick === c.key && <em className="cc-tag">Best match</em>}</span>
                  {c.batch}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Fee</th>{courses.map((c) => <td key={c.key} className={hi(c.key)}><b>{c.fee}</b></td>)}</tr>
            <tr><th scope="row">Duration</th>{courses.map((c) => <td key={c.key} className={hi(c.key)}><span className="bp-compare__bar"><i style={{ width: `${((c.theory + c.practical) / 12) * 100}%` }} /></span>{c.theory + c.practical} months</td>)}</tr>
            <tr><th scope="row">Theory</th>{courses.map((c) => <td key={c.key} className={hi(c.key)}>{c.theory} {c.theory > 1 ? "months" : "month"}</td>)}</tr>
            <tr><th scope="row">Live-market practice</th>{courses.map((c) => <td key={c.key} className={hi(c.key)}>{c.practical} months</td>)}</tr>
            <tr><th scope="row">How you learn</th>{courses.map((c) => <td key={c.key} className={hi(c.key)}>{c.mode}</td>)}</tr>
            <tr><th scope="row">Best for</th>{courses.map((c) => <td key={c.key} className={hi(c.key)}>{c.who[0]}</td>)}</tr>
            <tr><th scope="row"><span className="sr-only">Enrol</span></th>{courses.map((c) => <td key={c.key} className={hi(c.key)}><a className="bj-btn bj-btn--sm" href={c.enrol} target="_blank" rel="noopener noreferrer">Enrol · {c.fee}</a></td>)}</tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
