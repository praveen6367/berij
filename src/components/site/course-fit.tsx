"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Alt = { href: string; label: string; why: string };

/** "Is this course for you?": tick the lines that sound like you; the answer follows. */
export function CourseFit({ who, points, image, enrol, fee, alt }: { who: string[]; points: string[]; image: string; enrol: string; fee: string; alt: Alt }) {
  const [on, setOn] = useState<number[]>([]);
  const n = on.length;
  const fits = n >= 2;
  const toggle = (i: number) => setOn((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <div className="cf" data-reveal>
      <div className="cf-media">
        <Image src={image} alt="" fill sizes="(max-width: 1000px) 90vw, 560px" />
        <div className="cf-incl">
          <span>What&apos;s included</span>
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>
      <div className="cf-side">
        <span className="cf-ask">Tick what sounds like you</span>
        <div className="cf-list" role="group" aria-label="What sounds like you">
          {who.map((w, i) => (
            <button key={w} type="button" aria-pressed={on.includes(i)} className={on.includes(i) ? "is-on" : ""} onClick={() => toggle(i)}>
              <span className="cf-box" aria-hidden />{w}
            </button>
          ))}
        </div>
        <div className={`cf-out${n === 0 ? "" : fits ? " is-fit" : " is-maybe"}`} aria-live="polite">
          {n === 0 ? (
            <p><b>{who.length} quick checks.</b> Tick any that are true and we&apos;ll tell you whether this batch suits you.</p>
          ) : fits ? (
            <>
              <p key="fit"><b>This sounds like your course.</b> {n === who.length ? "Every point matches." : `${n} of ${who.length} points match.`}</p>
              <a className="bj-btn" href={enrol} target="_blank" rel="noopener noreferrer">Enrol · {fee}</a>
            </>
          ) : (
            <>
              <p key="maybe"><b>Worth comparing first.</b> {alt.why}</p>
              <div className="cf-acts">
                <Link className="bj-btn bj-btn--sm" href={alt.href}>See {alt.label}</Link>
                <Link className="cf-cmp" href="/courses#compare">Compare all three</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
