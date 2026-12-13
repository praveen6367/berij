"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";

/** the hero's dark-slide mesh */
const MESH = ["#000000", "#06240f", "#010603", "#145a22", "#020d05"];

export type Crumb = { href: string; label: string };
export type HeroAction = { href: string; label: string; external?: boolean };

/**
 * Inner-page hero: the homepage's dark green mesh, breadcrumb, a big headline whose
 * words rise in, a short lede, up to two actions, and an optional cut-out portrait.
 */
export function PageHero({
  crumbs, title, accent, lede, actions = [], image, facts, art, side, below, center, className = "",
}: {
  crumbs: Crumb[];
  title: string;
  accent?: string;
  lede: string;
  actions?: HeroAction[];
  image?: { src: string; alt: string };
  facts?: { k: string; v: string }[];
  art?: React.ReactNode;
  /** interactive right column (a form, a calculator): not hidden from assistive tech */
  side?: React.ReactNode;
  /** extra content under the actions (a search box) */
  below?: React.ReactNode;
  center?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = title.split(" ");
  const accentWords = accent ? accent.split(" ") : [];
  let n = 0;

  return (
    <section ref={root} className={`bp-hero${image || art || side ? " has-image" : ""}${art || side ? " has-art" : ""}${center ? " is-center" : ""} ${className}`}>
      <div className="bp-hero__mesh" aria-hidden>
        <MeshGradient colors={MESH} distortion={1} swirl={0.6} grainMixer={0} grainOverlay={0} speed={live ? 0.6 : 0} maxPixelCount={1600 * 900} style={{ width: "100%", height: "100%" }} />
      </div>
      <div className="bp-hero__inner">
        <div className="bp-hero__copy">
          <nav className="bp-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map((c, i) => (
              <span key={c.href}>
                <i aria-hidden>/</i>
                {i === crumbs.length - 1 ? <b aria-current="page">{c.label}</b> : <Link href={c.href}>{c.label}</Link>}
              </span>
            ))}
          </nav>
          <h1>
            {words.map((w) => (
              <span key={`w${n}`}><span className="bp-mask"><span className="bp-word" style={{ "--n": n++ } as React.CSSProperties}>{w}</span></span>{" "}</span>
            ))}
            {accentWords.map((w) => (
              <span key={`a${n}`}><span className="bp-mask"><span className="bp-word bj-em" style={{ "--n": n++ } as React.CSSProperties}>{w}</span></span>{" "}</span>
            ))}
          </h1>
          <p className="bp-hero__lede">{lede}</p>
          {actions.length > 0 && (
            <div className="bp-hero__actions">
              {actions.map((a, i) => (
                a.external
                  ? <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className={`bj-btn ${i ? "bj-btn--light" : ""}`}>{a.label}</a>
                  : <Link key={a.href} href={a.href} className={`bj-btn ${i ? "bj-btn--light" : ""}`}>{a.label}</Link>
              ))}
            </div>
          )}
          {below}
        </div>
        {side && <div className="bp-hero__side">{side}</div>}
        {art && <div className="bp-hero__art bp-hero__art--art" aria-hidden>{art}</div>}
        {!art && image && (
          <div className="bp-hero__art">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 900px) 80vw, 520px" priority />
          </div>
        )}
      </div>
      {facts && (
        <dl className="bp-facts">
          {facts.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
        </dl>
      )}
    </section>
  );
}
