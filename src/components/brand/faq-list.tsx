"use client";

import { useEffect, useRef, useState } from "react";
import { faq } from "@/content/berij";

/**
 * FAQ: centered heading and stacked frosted blue-glass accordion tiles,
 * matching the clean single-column reference in Berij's theme.
 */
export function FaqList({
  items = faq as readonly { q: string; a: string }[],
  title = (
    <>
      Frequently Asked <span className="bj-em">Questions</span>
    </>
  ),
  lede = "Everything you need to know about our courses, live sessions, mentorship, and investment services.",
  id = "faq",
}: {
  items?: readonly { q: string; a: string }[];
  title?: React.ReactNode;
  lede?: string;
  id?: string;
  ask?: boolean;
} = {}) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id={id}
      className={`bjfaq ${inView ? "is-in" : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="bjfaq-in">
        <div className="bjfaq-head">
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="bjfaq-lede">{lede}</p>
        </div>

        <div className="bjfaq-list">
          {items.map((f, i) => {
            const on = open === i;
            const aid = `${id}-a-${i}`;
            return (
              <div
                key={f.q}
                className={`bjfaq-item${on ? " is-open" : ""}`}
                style={{ "--i": i } as React.CSSProperties}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={aid}
                    onClick={() => setOpen(on ? null : i)}
                  >
                    <span className="bjfaq-q">{f.q}</span>
                    <span className="bjfaq-plus" aria-hidden>
                      <i />
                      <i />
                    </span>
                  </button>
                </h3>
                <div id={aid} className="bjfaq-a" aria-hidden={!on}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
