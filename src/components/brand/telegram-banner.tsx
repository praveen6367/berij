"use client";

import { useEffect, useRef, useState } from "react";
import { socials } from "@/content/berij";
import { MARKS } from "@/content/social-icons";
import { ArrowIcon } from "./brand";
import "@/styles/berij-telegram-banner.css";

const TELEGRAM = socials.find((s) => s.key === "telegram")!;

/**
 * The Berij community on Telegram: one wide banner, the phone artwork on the
 * left and a single invitation on the right. It settles in gently when it
 * comes into view.
 */
export function TelegramBanner() {
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const mark = MARKS.telegram;

  return (
    <section ref={root} className={`tg ${inView ? "is-in" : ""}`} aria-labelledby="tg-title">
      <div className="tg-card">
        <div className="tg-art" aria-hidden>
          <picture>
            <source media="(max-width: 820px)" srcSet="/media/community/telegram-phone.webp" />
            <img src="/media/community/telegram-banner.webp" alt="" width={2000} height={767} loading="lazy" decoding="async" />
          </picture>
        </div>
        <div className="tg-copy">
          <span className="tg-label">
            <svg viewBox="0 0 24 24" aria-hidden><path d={mark.d} /></svg>
            Berij community on Telegram
          </span>
          <h2 id="tg-title">Learn together.<br />Trade with clarity.</h2>
          <p>{TELEGRAM.line} Join traders and learners who read the market the Berij way.</p>
          <a className="tg-btn" href={TELEGRAM.href} target="_blank" rel="noopener">
            Join on Telegram <ArrowIcon />
          </a>
          <span className="tg-note">Free to join</span>
        </div>
      </div>
    </section>
  );
}
