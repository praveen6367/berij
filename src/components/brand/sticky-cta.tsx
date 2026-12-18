"use client";

import { useEffect, useState } from "react";
import { ArrowIcon } from "./brand";
import "@/styles/berij-sticky-cta.css";

const DISMISS_KEY = "berij-sticky-dismissed";

/**
 * Compact bottom-docked trapezoid consultation bar featuring Sushant & Rutuja's
 * cutouts rising above the top edge and Berij's .bj-btn--sm CTA.
 */
export function StickyCta() {
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      /* ignore storage errors */
    }

    const onScroll = () => {
      setShown(window.scrollY > 480);
    };
    const id = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  if (dismissed) return null;

  return (
    <aside
      className={`bjstbar${shown ? " is-on" : ""}`}
      aria-label="Talk to Berij mentors"
    >
      <div className="bjstbar-bg" aria-hidden />

      <div className="bjstbar-in">
        <div className="bjstbar-people" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bjstbar-p1" src="/media/team/sushant.webp" alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bjstbar-p2" src="/media/team/rutuja.webp" alt="" />
        </div>

        <div className="bjstbar-copy">
          <strong>
            Talk to <span className="bjstbar-em">Sushant &amp; Rutuja</span>
          </strong>
          <span>Courses, mentorship, or portfolio planning.</span>
        </div>

        <a className="bj-btn bj-btn--dark bj-btn--sm bjstbar-btn" href="/contact">
          Book a Call
          <span className="bj-btn__icon" aria-hidden>
            <ArrowIcon />
          </span>
        </a>

        <button
          type="button"
          className="bjstbar-close"
          onClick={dismiss}
          aria-label="Dismiss consultation bar"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
