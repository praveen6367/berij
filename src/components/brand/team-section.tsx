"use client";

import { useEffect, useRef, useState } from "react";
import { team } from "@/content/berij";
import { ArrowIcon } from "./brand";
import "@/styles/berij-team.css";

/**
 * Our Team section placed right after the Telegram community banner.
 * Styled in Berij's dark navy & royal-blue palette with portraits rising
 * above each card's top edge and fading into the dark floor.
 */
export function TeamSection() {
  const root = useRef<HTMLElement>(null);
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
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={root}
      id="team"
      className={`bjteam ${inView ? "is-in" : ""}`}
      aria-labelledby="bjteam-title"
    >
      <div className="bjteam-in">
        <div className="bjteam-head">
          <div>
            <h2 id="bjteam-title">
              Our <span className="bj-em">Team</span>
            </h2>
            <p>Mentors, advisors, and market practitioners behind Berij Financial Services.</p>
          </div>
          <a className="bj-btn bj-btn--dark" href="/about">
            About Us
            <span className="bj-btn__icon" aria-hidden>
              <ArrowIcon />
            </span>
          </a>
        </div>

        <div className="bjteam-grid">
          {team.map((member) => (
            <article key={member.key} className="bjteam-member">
              <div className="bjteam-frame">
                <div className="bjteam-card" aria-hidden />
                <img
                  className="bjteam-photo"
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="bjteam-name">{member.name}</h3>
              <p className="bjteam-role">{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
