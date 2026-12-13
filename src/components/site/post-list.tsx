"use client";

import { SceneArt } from "./iso-art";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import type { Article } from "@/content/articles";

const TAGS = ["All", "Basics", "Risk", "Investing", "Safety"] as const;

/** Article cards with a topic filter; the first card in view is the large lead. */
export function PostList({ posts }: { posts: Article[] }) {
  const [tag, setTag] = useState<(typeof TAGS)[number]>("All");
  const shown = tag === "All" ? posts : posts.filter((p) => p.tag === tag);
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const b = bar.current?.querySelector<HTMLElement>(`[data-t="${tag}"]`);
    if (b) setPill({ x: b.offsetLeft, w: b.offsetWidth });
  }, [tag]);
  const count = (t: string) => (t === "All" ? posts.length : posts.filter((p) => p.tag === t).length);
  return (
    <>
      <div ref={bar} className="bp-filter bp-filter--pill" role="group" aria-label="Filter by topic">
        <span className="bp-filter__pill" style={{ translate: `${pill.x}px 0`, width: pill.w }} aria-hidden />
        {TAGS.map((t) => (
          <button key={t} data-t={t} type="button" className={t === tag ? "is-on" : ""} aria-pressed={t === tag} onClick={() => setTag(t)}>
            {t}<i>{count(t)}</i>
          </button>
        ))}
      </div>
      <div className="bp-posts is-in" key={tag}>
        {shown.map((p, i) => (
          <Link key={p.slug} href={`/learn/${p.slug}`} className={`bp-post${i === 0 && shown.length > 2 ? " bp-post--lead" : ""}`} style={{ animation: `bp-fade 900ms cubic-bezier(0.16,1,0.3,1) ${i * 70}ms both` }}>
            <span className="bp-post__cover"><SceneArt k={p.icon} /></span>
            <span className="bp-post__tag">{p.tag}</span>
            <h3>{p.title}</h3>
            <p>{p.dek}</p>
            <span className="bp-post__meta">
              {p.mins} min read
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
