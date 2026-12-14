"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MENU, ANNOUNCEMENT, ANN_KEY, type MenuGroup } from "@/content/site";
import { contact } from "@/content/berij";
import { IsoArt } from "@/components/site/iso-art";
import { Icon } from "@/components/site/icons";
import { ArrowIcon, BrandLogo } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import "@/styles/berij-mega.css";

/**
 * Header (design system v1). Logo left, a soft pill of menu groups in the centre that
 * opens a mega panel on hover or click, consultation CTA right. Condenses on scroll.
 * On mobile a full-screen ink sheet opens from the burger, with the same groups.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [pill, setPill] = useState({ x: 0, w: 0, on: false });
  const links = useRef<HTMLUListElement>(null);
  const closeT = useRef<number | undefined>(undefined);
  const hoverAt = useRef(0);
  const path = usePathname();
  const [seenPath, setSeenPath] = useState(path);

  // close everything when the route changes
  if (seenPath !== path) {
    setSeenPath(path);
    setMenu(null);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // the announcement bar slides away once the page scrolls or the mobile menu opens
  useEffect(() => {
    document.documentElement.classList.toggle("ann-up", scrolled || open);
  }, [scrolled, open]);

  useEffect(() => {
    document.documentElement.classList.toggle("bj-menu-open", open);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(null); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // the soft highlight slides to the hovered group
  useLayoutEffect(() => {
    const ul = links.current;
    const li = menu && ul ? ul.querySelector<HTMLElement>(`[data-group="${menu}"]`) : null;
    if (li) setPill({ x: li.offsetLeft, w: li.offsetWidth, on: true });
    else setPill((p) => ({ ...p, on: false }));
  }, [menu]);

  const show = (k: string) => { window.clearTimeout(closeT.current); setMenu(k); };
  const hide = () => { window.clearTimeout(closeT.current); closeT.current = window.setTimeout(() => setMenu(null), 180); };
  const group = MENU.find((g) => g.key === menu);
  const here = (g: (typeof MENU)[number]) => g.links.some((l) => l.href.split("#")[0] !== "/" && path.startsWith(l.href.split("#")[0]));

  return (
    <>
    <AnnouncementBar />
    <header className={`bj-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""} ${group ? "has-mega" : ""}`}>
      <nav className="bj-header__bar" aria-label="Primary">
        <Link href="/" className="bj-header__brand" aria-label="Berij Financial Services home">
          <BrandLogo height={40} priority className="bj-header__logo bj-header__logo--ink" />
          <BrandLogo tone="white" height={40} className="bj-header__logo bj-header__logo--white" />
          {/* landing point for the intro loader's spark (sits over the logo's spark) */}
          <span data-logo-spark className="bj-header__spark" aria-hidden />
        </Link>

        <ul ref={links} className="bj-header__links" onMouseLeave={hide}>
          <li className={`bj-mega__pill ${pill.on ? "is-on" : ""}`} style={{ translate: `${pill.x}px 0`, width: pill.w }} aria-hidden />
          {MENU.map((g) => (
            <li key={g.key} data-group={g.key} onMouseEnter={() => { if (menu !== g.key) hoverAt.current = performance.now(); show(g.key); }}>
              <button
                type="button"
                className={here(g) ? "is-here" : ""}
                aria-expanded={menu === g.key}
                aria-controls="bj-mega"
                onClick={() => {
                  // a click straight after the hover that opened it keeps it open
                  const fresh = performance.now() - hoverAt.current < 500;
                  setMenu((m) => (m === g.key && !fresh ? null : g.key));
                }}
              >
                {g.label}
                <svg viewBox="0 0 12 12" aria-hidden><path d="m3 4.5 3 3 3-3" /></svg>
              </button>
            </li>
          ))}
        </ul>

        <div className="bj-header__cta">
          <ThemeToggle />
          <Link href="/courses" className="bj-btn bj-btn--ghost bj-btn--sm bj-header__enrol">
            Enrol
          </Link>
          <Link href="/contact" className="bj-btn bj-btn--sm bj-header__book">
            Book a consultation
            <span className="bj-btn__icon">
              <ArrowIcon />
            </span>
          </Link>
          <button
            type="button"
            className="bj-header__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="bj-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <i />
            <i />
          </button>
        </div>
      </nav>

      {/* desktop mega panel */}
      <div id="bj-mega" className={`bj-mega ${group ? "is-open" : ""}`} onMouseEnter={() => menu && show(menu)} onMouseLeave={hide} inert={!group}>
        {group && <MegaPanel key={group.key} group={group} close={() => setMenu(null)} />}
      </div>

      {/* mobile sheet */}
      <div id="bj-menu" className="bj-header__sheet" inert={!open} aria-hidden={!open}>
        <div className="bj-sheet__groups">
          {MENU.map((g, gi) => (
            <div key={g.key} className="bj-sheet__group" style={{ transitionDelay: `${60 + gi * 50}ms` }}>
              <Link href={g.href} className="bj-sheet__head" onClick={() => setOpen(false)}>
                <span className="bj-label">0{gi + 1}</span>
                {g.label}
              </Link>
              <ul>
                {g.links.filter((l) => l.href !== g.href).map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/contact" className="bj-btn bj-header__sheet-cta" onClick={() => setOpen(false)}>
          Book a consultation
          <span className="bj-btn__icon">
            <ArrowIcon />
          </span>
        </Link>
      </div>
    </header>
    </>
  );
}

/** One group's panel: a typeset intro, the links as ruled rows, and a quiet preview of the hovered link. */
function MegaPanel({ group, close }: { group: MenuGroup; close: () => void }) {
  const [act, setAct] = useState(0);
  const cur = group.links[act];
  const pv = cur.preview ?? { title: cur.label, body: cur.note };
  return (
    <div className={`mm mm--${group.key}`}>
      <aside className="mm-intro">
        <Link href={group.href} className="mm-intro__head" onClick={close}>{group.label}</Link>
        <p>{group.intro}</p>
        <div className="mm-intro__next">
          <b>{group.feature.title}</b>
          <span>{group.feature.body}</span>
          <Link href={group.feature.href} className="mm-textlink" onClick={close}>{group.feature.cta} <ArrowIcon /></Link>
        </div>
        <dl className="mm-intro__contact">
          <div><dt>Call</dt><dd><a href={`tel:${contact.tel}`}>{contact.phone}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Message the team</a></dd></div>
        </dl>
      </aside>

      <ul className="mm-links">
        {group.links.map((l, i) => (
          <li key={l.href + l.label} style={{ "--i": i } as React.CSSProperties}>
            <Link href={l.href} className={i === act ? "is-act" : ""} onClick={close} onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)}>
              <span className="mm-ic"><Icon k={l.icon} /></span>
              <span className="mm-txt"><b>{l.label}</b><span>{l.note}</span></span>
              <span className="mm-go" aria-hidden><ArrowIcon /></span>
            </Link>
          </li>
        ))}
      </ul>

      <Link href={cur.href} className="mm-pv" onClick={close} tabIndex={-1} aria-hidden>
        <span className="mm-pv__art" key={`a${act}`}><IsoArt kind={cur.iso} /></span>
        <span className="mm-pv__copy" key={`c${act}`}>
          <b>{pv.title}</b>
          <span>{pv.body}</span>
          {pv.meta && <span className="mm-pv__meta">{pv.meta.join("  ·  ")}</span>}
        </span>
      </Link>
    </div>
  );
}

/** A slim, dismissible line above the header. */
function AnnouncementBar() {
  const a = ANNOUNCEMENT;
  const close = () => {
    try { localStorage.setItem(ANN_KEY, a.id); } catch {}
    document.documentElement.classList.add("ann-off");
  };
  return (
    <div className="bj-ann" role="region" aria-label="Announcement">
      <Link href={a.href} className="bj-ann__link">
        <span className="bj-ann__tag">{a.tag}</span>
        <span className="bj-ann__sep" aria-hidden />
        <span className="bj-ann__text"><span className="bj-ann__long">{a.text}</span><span className="bj-ann__short">{a.short}</span></span>
        <span className="bj-ann__sep bj-ann__sep--2" aria-hidden />
        <span className="bj-ann__cta">{a.cta}<span className="bj-ann__arrow" aria-hidden><ArrowIcon /></span></span>
      </Link>
      <button type="button" className="bj-ann__close" aria-label="Close announcement" onClick={close}>
        <svg viewBox="0 0 16 16" aria-hidden><path d="M4 4l8 8M12 4l-8 8" /></svg>
      </button>
    </div>
  );
}
