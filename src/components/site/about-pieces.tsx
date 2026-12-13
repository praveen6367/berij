"use client";

import Link from "next/link";
import { useState } from "react";
import type { IconKey } from "@/content/site";
import { IsoArt, type IsoKind, SceneArt } from "./iso-art";

const SEAL = "Understanding first · Wealth follows · Kolhapur · ";

/** About hero: classroom behind, the two founders in front, a turning seal. */
export function AboutCollage({ people }: { people: { name: string; role: string }[] }) {
  return (
    <div className="ac ac--iso">
      <IsoArt kind="about" />
      <div className="ac-names">
        {people.map((p) => <span key={p.name} className="ba-glass ac-name"><b>{p.name}</b>{p.role}</span>)}
      </div>
      <svg className="ac-seal" viewBox="0 0 200 200" aria-hidden>
        <defs><path id="ac-ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
        <circle cx="100" cy="100" r="96" />
        <text><textPath href="#ac-ring" textLength={462} lengthAdjust="spacing">{SEAL}</textPath></text>
        <path className="ac-seal__spark" d="M100 72c2.2 17 8.2 23 25 25-16.8 2.2-22.8 8.2-25 25-2.2-16.8-8.2-22.8-25-25 16.8-2 22.8-8 25-25Z" />
      </svg>
      <span className="ba-glass ba-chip ac-chip">Shahupuri, Kolhapur</span>
    </div>
  );
}

/** Principles as expanding columns: hover or focus one to open it. */
export function Principles({ items }: { items: { icon: IconKey; title: string; body: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="pr" data-reveal="stagger">
      {items.map((p, i) => (
        <button
          key={p.title}
          type="button"
          className={`pr-col ${i === open ? "is-open" : ""}`}
          onMouseEnter={() => setOpen(i)}
          onFocus={() => setOpen(i)}
          onClick={() => setOpen(i)}
          aria-expanded={i === open}
        >
          <span className="pr-n">{String(i + 1).padStart(2, "0")}</span>
          <span className="pr-art" aria-hidden><SceneArt k={p.icon} /></span>
          <span className="pr-t">{p.title}</span>
          <span className="pr-b">{p.body}</span>
        </button>
      ))}
    </div>
  );
}

/** One roof, three rooms: the roof line draws in, the three pillars rise under it. */
export function OneRoof() {
  const rooms: { href: string; iso: IsoKind; t: string; b: string; cta: string }[] = [
    { href: "/courses", iso: "offline", t: "Learn", b: "Courses offline in Kolhapur, live online, or one-to-one.", cta: "See the courses" },
    { href: "/services/live-trading", iso: "video", t: "Practise", b: "Live trading streams during market hours, reasoning included.", cta: "Watch it live" },
    { href: "/services", iso: "funds", t: "Invest", b: "Advisory, mutual funds, insurance and unlisted shares.", cta: "See the services" },
  ];
  return (
    <ol className="or2" data-reveal>
      {rooms.map((r, i) => (
        <li key={r.t} style={{ "--i": i } as React.CSSProperties}>
          <Link href={r.href} className="or2-room">
            <span className="or2-art" aria-hidden><IsoArt kind={r.iso} /></span>
            <span className="or2-n">{String(i + 1).padStart(2, "0")}</span>
            <b>{r.t}</b>
            <span className="or2-b">{r.b}</span>
            <span className="or2-cta">{r.cta}<svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
