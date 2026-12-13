"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contact, faq, mentors, reviews, socials, stats, why } from "@/content/berij";
import Image from "next/image";
import { Spark } from "./spark";

gsap.registerPlugin(ScrollTrigger);

/** Shared entrance: [data-rv] children rise and un-blur as the section enters. */
function useReveal(extra?: (el: HTMLElement) => void) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        const items = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-rv]"));
        // hide only what is still below the fold, so nothing flashes before it animates in
        gsap.set(items.filter((x) => x.getBoundingClientRect().top > window.innerHeight * 0.88), { y: 34, opacity: 0 });
        ScrollTrigger.batch(items, {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 34, opacity: 0, filter: "blur(8px)" },
              { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.07, ease: "expo.out", clearProps: "filter" },
            ),
        });
      }
      extra?.(el);
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return root;
}

function Head({ title, lede, center = false }: { title: ReactNode; lede?: string; center?: boolean }) {
  return (
    <div className={`vm-section-head ${center ? "vm-section-head--center" : ""}`}>
      <h2 data-rv className="vm-h2 vm-h2--sm">
        {title}
      </h2>
      {lede && (
        <p data-rv className="vm-lede">
          {lede}
        </p>
      )}
    </div>
  );
}

/* ---------- highlights strip (under the hero) ---------- */
const HIGHLIGHTS = [
  { k: "Courses", v: "Online & offline batches" },
  { k: "Mentors", v: "Founders who teach" },
  { k: "Certificate", v: "On course completion" },
  { k: "Membership", v: "Lifetime learning access" },
];

export function Highlights() {
  const root = useReveal();
  return (
    <section ref={root} className="vm-hl" aria-label="At a glance">
      <ul>
        {HIGHLIGHTS.map((h) => (
          <li key={h.k} data-rv>
            <Spark />
            <span>
              <strong>{h.k}</strong>
              <em>{h.v}</em>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- why Berij (six reasons) ---------- */
const WHY_ICONS: Record<string, ReactNode> = {
  practice: <path d="M3 17l5-6 4 4 8-9M15 6h5v5" />,
  roof: <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />,
  lifetime: <path d="M12 7v5l3 2M21 12a9 9 0 1 1-3-6.7M21 4v4h-4" />,
  network: <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 10a2.5 2.5 0 1 0 0-5M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 14c3 0 6 2 6 6" />,
  levels: <path d="M4 20V14M10 20V9M16 20V4M2 20h20" />,
  transparent: <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6l8-3ZM8.5 12l2.5 2.5 4.5-5" />,
};

export function Why() {
  const root = useReveal();
  const glow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <section ref={root} id="why" className="vm-why" aria-labelledby="why-title">
      <Head
        title={
          <span id="why-title">
            More than a course. <em className="vm-serif">A place to grow.</em>
          </span>
        }
        lede="Learning, practising and investing sit under one roof here, with the same people guiding you through each."
      />
      <div className="vm-why__grid">
        {why.map((w, i) => (
          <article key={w.key} data-rv className="vm-why__card" onPointerMove={glow}>
            <div className="vm-why__top">
              <svg viewBox="0 0 24 24" className="vm-why__ico" aria-hidden>
                {WHY_ICONS[w.key]}
              </svg>
              <span className="vm-mono">0{i + 1}</span>
            </div>
            <h3>{w.title}</h3>
            <p>{w.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- stats (count up) ---------- */
export function Stats() {
  const root = useReveal((el) => {
    el.querySelectorAll<HTMLElement>("[data-count-to]").forEach((n) => {
      const to = Number(n.dataset.countTo);
      const dec = Number(n.dataset.dec);
      const o = { v: 0 };
      gsap.to(o, {
        v: to,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
        onUpdate: () => {
          n.textContent = o.v.toFixed(dec);
        },
      });
    });
  });
  return (
    <section ref={root} className="vm-stats" aria-label="Berij in numbers">
      <ul>
        {stats.map((s) => (
          <li key={s.label} data-rv>
            <strong>
              <span data-count-to={s.value} data-dec={s.decimals}>
                {s.value.toFixed(s.decimals)}
              </span>
              <i>{s.suffix}</i>
            </strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- mentors ---------- */
export function Mentors() {
  const root = useReveal();
  return (
    <section ref={root} id="mentors" className="vm-mentors" aria-labelledby="mentors-title">
      <Head
        title={
          <span id="mentors-title">
            Taught by the people <em className="vm-serif">who built Berij.</em>
          </span>
        }
        lede="The founders teach, mentor and answer your questions themselves, in the classroom and during live market hours."
      />
      <div className="vm-mentors__grid">
        {mentors.map((m) => (
          <article key={m.key} data-rv className="vm-mentor">
            <div className="vm-mentor__photo">
              <div className="vm-founder__lines" aria-hidden />
              <span aria-hidden>{m.initials}</span>
              <Image src={m.photo} alt={`${m.name}, ${m.role}`} width={760} height={760} sizes="(max-width: 620px) 90vw, 340px" />
            </div>
            <div className="vm-mentor__body">
              <h3>{m.name}</h3>
              <p className="vm-mentor__role">{m.role}</p>
              <ul className="vm-mentor__creds">
                {m.creds.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p>{m.body}</p>
              {m.links.length > 0 && (
                <div className="vm-mentor__links">
                  {m.links.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="vm-link">
                      {l.label} <span aria-hidden>↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- reviews (two counter-scrolling rows) ---------- */
export function Reviews() {
  const root = useReveal();
  const rows = [reviews.slice(0, 3), reviews.slice(3)];
  return (
    <section ref={root} className="vm-reviews" aria-labelledby="reviews-title">
      <Head
        center
        title={
          <span id="reviews-title">
            In their <em className="vm-serif">own words.</em>
          </span>
        }
        lede="Unedited Google reviews from people who learned with Berij."
      />
      <div className="vm-reviews__rows" data-rv>
        {rows.map((row, r) => (
          <div key={r} className={`vm-reviews__row ${r ? "is-rev" : ""}`}>
            <div className="vm-reviews__track">
              {[...row, ...row, ...row, ...row].map((x, i) => (
                <figure key={i} className="vm-review" aria-hidden={i >= row.length || undefined}>
                  <div className="vm-review__stars" aria-label="Google review">
                    ★★★★★
                  </div>
                  <blockquote>“{x.text}”</blockquote>
                  <figcaption>
                    <span className="vm-review__av">{x.name[0]}</span>
                    {x.name}
                    <em>Google review</em>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const root = useReveal();
  return (
    <section ref={root} id="faq" className="vm-faq" aria-labelledby="faq-title">
      <Head
        title={
          <span id="faq-title">
            Before you <em className="vm-serif">enrol.</em>
          </span>
        }
        lede="Straight answers about who the courses are for, what you'll learn and how long it takes."
      />
      <div className="vm-faq__list">
        {faq.map((f, i) => (
          <details key={f.q} data-rv className="vm-faq__item" open={i === 0}>
            <summary>
              <span className="vm-mono">0{i + 1}</span>
              <span>{f.q}</span>
              <i aria-hidden />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- connect ---------- */
const SOCIAL_ICONS: Record<string, ReactNode> = {
  telegram: <path d="M21 4L3 11l6 2 2 6 3-4 5 4 2-15ZM9 13l8-6" />,
  youtube: <path d="M3 8.5C3 6.6 4.6 5 6.5 5h11C19.4 5 21 6.6 21 8.5v7c0 1.9-1.6 3.5-3.5 3.5h-11C4.6 19 3 17.4 3 15.5v-7ZM10 9v6l5-3-5-3Z" />,
  instagram: <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" />,
  linkedin: <path d="M4 9v11M4 4.5v.01M9 20v-6a3 3 0 0 1 6 0v6M9 9v11M15 11c1-1.3 2-2 3.5-2C20 9 21 10 21 12.5V20" />,
  facebook: <path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.7 1.8-1.7H18V2.6C17.4 2.5 16.4 2.4 15.3 2.4 12.8 2.4 11 4 11 6.8v2.7H8V13h3v8" />,
  whatsapp: <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Zm5-11c0 3.5 2.5 6 6 6l1.5-1.5-2-1-1 1c-1-.4-2-1.4-2.5-2.5l1-1-1-2L9 9Z" />,
};

export function Connect() {
  const root = useReveal();
  return (
    <section ref={root} className="vm-connect" aria-labelledby="connect-title">
      <Head
        title={
          <span id="connect-title">
            Stay close to <em className="vm-serif">the market.</em>
          </span>
        }
        lede="Follow Berij wherever you spend your time for updates, lessons and market reads."
      />
      <div className="vm-connect__grid">
        {socials.map((s) => (
          <a key={s.key} data-rv href={s.href} target="_blank" rel="noopener noreferrer" className="vm-social">
            <svg viewBox="0 0 24 24" aria-hidden>
              {SOCIAL_ICONS[s.key]}
            </svg>
            <span className="vm-social__name">{s.label}</span>
            <span className="vm-social__line">{s.line}</span>
            <span className="vm-social__go" aria-hidden>
              ↗
            </span>
          </a>
        ))}
      </div>
      <p className="vm-connect__note" data-rv>
        Prefer to talk? Call <a href={`tel:${contact.tel}`}>{contact.phone}</a> or write to{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    </section>
  );
}
