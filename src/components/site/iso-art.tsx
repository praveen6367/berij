"use client";

import { useId } from "react";
import type { IconKey } from "@/content/site";
import { ICON_PATHS } from "./icons";
import "@/styles/berij-glass-art.css";

/**
 * Card art in the homepage's language: two pieces of glass layered in depth —
 * a small widget card behind, a glass tile with a line icon in front — over a
 * soft blue glow and a faint dot field. Calm and flat-lit, no clay objects.
 * The names (IsoArt, SceneArt) stay so every slot on the site keeps working.
 */

export type IsoKind = "offline" | "online" | "mentorship" | "about" | "courses" | "video" | "funds" | "shield" | "books" | "calc" | "chat" | "vault";

const ICON: Record<IsoKind, IconKey> = {
  offline: "class", online: "screen", mentorship: "person", about: "spark", courses: "chart", video: "live",
  funds: "pie", shield: "shield", books: "book", calc: "calc", chat: "help", vault: "rocket",
};

/** what the small card behind shows: a few lines, a bar chart, a line chart or a ring */
type Back = "lines" | "bars" | "line" | "ring";
const BACK: Record<IsoKind, Back> = {
  offline: "lines", online: "line", mentorship: "ring", about: "lines", courses: "bars", video: "line",
  funds: "ring", shield: "lines", books: "lines", calc: "bars", chat: "lines", vault: "line",
};

function BackCard({ kind }: { kind: Back }) {
  return (
    <g transform="translate(216 58) rotate(6) scale(1.1)">
      <rect className="ga-card" width="150" height="112" rx="18" />
      <rect className="ga-sub" x="18" y="20" width="54" height="7" rx="3.5" />
      {kind === "lines" && (
        <>
          <rect className="ga-sub" x="18" y="46" width="112" height="6" rx="3" />
          <rect className="ga-sub" x="18" y="62" width="90" height="6" rx="3" />
          <rect className="ga-acc" x="18" y="82" width="46" height="10" rx="5" />
        </>
      )}
      {kind === "bars" && [0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className={i === 4 ? "ga-acc" : "ga-dim"} x={18 + i * 24} y={92 - (18 + i * 11)} width="14" height={18 + i * 11} rx="3" />
      ))}
      {kind === "line" && (
        <>
          <path className="ga-stroke" d="M18 86 L44 74 L66 80 L92 58 L114 64 L132 42" />
          <circle className="ga-dot" cx="132" cy="42" r="4.5" />
        </>
      )}
      {kind === "ring" && (
        <>
          <circle className="ga-track" cx="104" cy="66" r="22" />
          <circle className="ga-arc" cx="104" cy="66" r="22" pathLength={1} />
          <rect className="ga-sub" x="18" y="52" width="52" height="6" rx="3" />
          <rect className="ga-sub" x="18" y="68" width="38" height="6" rx="3" />
        </>
      )}
    </g>
  );
}

export function IsoArt({ kind, className = "" }: { kind: IsoKind; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={`iso ga ga--${kind} ${className}`} viewBox="0 0 400 380" aria-hidden focusable="false">
      <defs>
        <radialGradient id={`ga${id}-glow`} cx="50%" cy="62%" r="50%">
          <stop offset="0" className="ga-glow-a" />
          <stop offset="1" className="ga-glow-b" />
        </radialGradient>
        <linearGradient id={`ga${id}-tile`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ga-tile-a" />
          <stop offset="1" className="ga-tile-b" />
        </linearGradient>
        <pattern id={`ga${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" className="ga-dotfield" />
        </pattern>
        <radialGradient id={`ga${id}-fade`} cx="50%" cy="55%" r="50%">
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`ga${id}-mask`}><rect width="400" height="380" fill={`url(#ga${id}-fade)`} /></mask>
      </defs>

      <ellipse cx="200" cy="230" rx="190" ry="150" fill={`url(#ga${id}-glow)`} />
      <rect width="400" height="380" fill={`url(#ga${id}-dots)`} mask={`url(#ga${id}-mask)`} />

      <BackCard kind={BACK[kind]} />

      {/* the front glass tile with the icon */}
      <g transform="translate(84 102) scale(1.22)">
        <rect className="ga-shadow" x="10" y="26" width="168" height="168" rx="40" />
        <rect width="180" height="180" rx="40" fill={`url(#ga${id}-tile)`} className="ga-tile" />
        <rect x="1" y="1" width="178" height="178" rx="39" className="ga-edge" />
        <svg x="50" y="50" width="80" height="80" viewBox="0 0 24 24" className="ga-icon" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {ICON_PATHS[ICON[kind]]}
        </svg>
      </g>
    </svg>
  );
}

/** The art that best matches a menu/topic icon. */
export const ISO_FOR: Record<string, IsoKind> = {
  class: "offline", screen: "online", person: "mentorship", grid: "courses", chart: "courses", pie: "funds",
  shield: "shield", rocket: "vault", live: "video", book: "books", calc: "calc", people: "mentorship",
  help: "chat", spark: "about", mail: "chat", pin: "offline",
};

/** Drop-in for illustration slots: the matching art. */
export function SceneArt({ k }: { k: string }) {
  const kind = (ISO_FOR[k] ?? (k in ISO_FOR ? undefined : (k as IsoKind))) ?? "courses";
  return <IsoArt kind={kind} className="iso-slot" />;
}
