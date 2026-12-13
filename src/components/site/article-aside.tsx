"use client";

import { SceneArt } from "./iso-art";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Table of contents that follows your reading position. */
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [act, setAct] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setAct(vis[0].target.id);
    }, { rootMargin: "-20% 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  const at = Math.max(0, items.findIndex((i) => i.id === act));
  return (
    <nav className="bp-toc" aria-label="On this page" style={{ "--at": at, "--n": items.length } as React.CSSProperties}>
      <b>On this page</b>
      <span className="bp-toc__rail" aria-hidden><i /></span>
      {items.map((i) => <a key={i.id} href={`#${i.id}`} className={i.id === act ? "is-on" : ""} aria-current={i.id === act ? "location" : undefined}>{i.label}</a>)}
    </nav>
  );
}

/** Right rail: a nudge toward the course, and sharing. */
export function ArticleAside({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <aside className="bp-aside">
      <div className="bp-aside__card">
        <span className="bp-aside__art" aria-hidden><SceneArt k="class" /></span>
        <b>Learn it properly</b>
        <p>Theory first, then practice in the live market beside your mentors.</p>
        <Link href="/courses" className="bj-btn bj-btn--sm">See the courses</Link>
      </div>
      <div className="bp-aside__share">
        <span>Share this guide</span>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(title)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`; }}
        >
          WhatsApp
        </a>
        <button type="button" onClick={copy}>{copied ? "Link copied" : "Copy link"}</button>
      </div>
    </aside>
  );
}
