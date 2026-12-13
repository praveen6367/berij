"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMagnet } from "./use-magnet";
import { Wordmark } from "./spark";
import { LightButton } from "./light-button";

const LINKS = [
  { href: "#programs", label: "Courses" },
  { href: "#why", label: "Why Berij" },
  { href: "#services", label: "Services" },
  { href: "#mentors", label: "Mentors" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Header. Brand + descriptor on the left, centred links, and on the right the
 * same secondary / primary buttons the rest of the page uses (md size).
 * Condenses into a glass bar on scroll.
 */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  useMagnet(root);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={root} className={`vm-nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <nav className="vm-nav__bar" aria-label="Primary">
        <Link href="/" className="vm-nav__brand" aria-label="Berij Financial Services home">
          <Wordmark />
          <span className="vm-nav__desc">Financial Services</span>
        </Link>
        <ul className="vm-nav__links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="vm-roll">
                <span data-text={l.label}>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="vm-nav__cta">
          <a href="#programs" className="vm-btn vm-btn--secondary vm-btn--md vm-nav__enrol">
            Enrol
          </a>
          <LightButton href="#contact" className="vm-nav__book">
            Book a consultation
          </LightButton>
          <button
            type="button"
            className="vm-nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <i />
            <i />
          </button>
        </div>
      </nav>
      <div className="vm-nav__sheet" hidden={!open}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>
          Book a consultation
        </a>
      </div>
    </header>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`vm-arrow ${className}`} viewBox="0 0 17 10" width="17" height="10" aria-hidden>
      <path d="M0.5 5h15M11.5 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
