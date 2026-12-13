import Link from "next/link";
import { SceneArt } from "./iso-art";
import type { IconKey } from "@/content/site";
import { ArrowIcon } from "@/components/brand/brand";
import { Icon } from "./icons";

/** A section heading in the homepage style: large display type with one gradient phrase. */
export function Head({ title, accent, lede, center = false, id }: { title: string; accent?: string; lede?: string; center?: boolean; id?: string }) {
  return (
    <div className={`bp-head${center ? " is-center" : ""}`} data-reveal>
      <h2 id={id}>
        {title.split(" ").map((w, i) => <span key={i} className="bp-w" style={{ "--w": i } as React.CSSProperties}>{w} </span>)}
        {accent && <span className="bp-w bj-em" style={{ "--w": title.split(" ").length } as React.CSSProperties}>{accent}</span>}
      </h2>
      {lede && <p>{lede}</p>}
    </div>
  );
}

/** A band of the page. tone: paper (default), white, tint (soft green) or ink (dark). */
export function Band({ children, tone = "paper", id, className = "" }: { children: React.ReactNode; tone?: "paper" | "white" | "tint" | "ink"; id?: string; className?: string }) {
  return (
    <section id={id} className={`bp-band bp-band--${tone} ${className}`}>
      <div className="bp-wrap">{children}</div>
    </section>
  );
}

/** Icon cards in a grid. */
export function CardGrid({ items, cols = 3, art = true }: { items: { icon: IconKey; title: string; body: string; href?: string }[]; cols?: 2 | 3 | 4; art?: boolean }) {
  return (
    <div className={`bp-cards bp-cards--${cols}`} data-reveal="stagger">
      {items.map((it) => {
        const inner = (
          <>
            {art ? <span className="bp-card__art"><SceneArt k={it.icon} /></span> : <span className="bp-card__ic"><Icon k={it.icon} /></span>}
            <h3>{it.title}</h3>
            <p>{it.body}</p>
            {it.href && <span className="bp-card__go">Learn more <ArrowIcon /></span>}
          </>
        );
        return it.href
          ? <Link key={it.title} href={it.href} className="bp-card is-link">{inner}</Link>
          : <div key={it.title} className="bp-card">{inner}</div>;
      })}
    </div>
  );
}

/** Numbered steps joined by a line. */
export function Steps({ items }: { items: { title: string; body: string; meta?: string }[] }) {
  return (
    <ol className="bp-steps" data-reveal="stagger">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="bp-steps__n">{String(i + 1).padStart(2, "0")}</span>
          {s.meta && <span className="bp-steps__meta">{s.meta}</span>}
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** A check list. */
export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="bp-checks" data-reveal="stagger">
      {items.map((t) => (
        <li key={t}>
          <svg viewBox="0 0 20 20" aria-hidden><path d="m5 10.5 3.2 3.2L15 7" /></svg>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** A quiet risk note. */
export function RiskNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="bp-risk" data-reveal>
      <span className="bp-risk__ic" aria-hidden><svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.4 3.4 8.3 8 9 4.6-.7 8-4.6 8-9V6l-8-3Z" /><path d="M12 8.5v4M12 15.6h.01" /></svg></span>
      <div><b>Read this before you invest</b><p>{children}</p></div>
    </aside>
  );
}
