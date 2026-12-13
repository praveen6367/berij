"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brand, contact, disclaimer, policies, socials } from "@/content/berij";
import { LightButton } from "./light-button";
import { Spark, Wordmark } from "./spark";
import { useMagnet } from "./use-magnet";

gsap.registerPlugin(ScrollTrigger);

export function FinalCta() {
  const root = useRef<HTMLElement>(null);
  useMagnet(root);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-cta-word]", {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
      gsap.from("[data-cta-fade]", {
        y: 24,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 60%" },
      });
      gsap.fromTo(
        "[data-cta-orb]",
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="contact" className="vm-cta" aria-labelledby="cta-title">
      <div data-cta-orb className="vm-cta__orb" aria-hidden />
      <h2 id="cta-title" className="vm-cta__title">
        <span className="vm-mask"><span data-cta-word>Take</span></span>{" "}
        <span className="vm-mask"><span data-cta-word>the</span></span>{" "}
        <span className="vm-mask"><span data-cta-word>first</span></span>
        <br />
        <span className="vm-mask"><em data-cta-word className="vm-serif vm-shine">step.</em></span>
      </h2>
      <p data-cta-fade className="vm-cta__sub">
        No trading experience needed. Start with the basics, practise live with your mentors, and keep their support long after the course.
      </p>
      <div data-cta-fade className="vm-hero__cta">
        <LightButton href="#programs" size="lg">
          Explore the courses
        </LightButton>
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="vm-btn vm-btn--secondary vm-btn--lg">
          <span>Chat on WhatsApp</span>
        </a>
      </div>
      <p data-cta-fade className="vm-cta__contact">
        <a href={`tel:${contact.tel}`}>{contact.phone}</a>
        <span aria-hidden>·</span>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <span aria-hidden>·</span>
        <span>Kolhapur, Maharashtra</span>
      </p>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="vm-footer">
      <div className="vm-footer__marquee" aria-hidden>
        <div className="vm-footer__marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i}>
              berij <Spark />
            </span>
          ))}
        </div>
      </div>
      <div className="vm-footer__grid">
        <div>
          <Wordmark className="vm-footer__logo" />
          <p className="vm-footer__note">{brand.mission}</p>
          <div className="vm-footer__social">
            {socials.map((x) => (
              <a key={x.key} href={x.href} target="_blank" rel="noopener noreferrer">
                {x.label}
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Explore">
          <p>Explore</p>
          <a href="#programs">Courses</a>
          <a href="#why">Why Berij</a>
          <a href="#services">Services</a>
          <a href="#mentors">Mentors</a>
          <a href="#faq">FAQ</a>
        </nav>
        <nav aria-label="Policies">
          <p>Policies</p>
          {policies.map((x) => (
            <a key={x.label} href={x.href}>
              {x.label}
            </a>
          ))}
        </nav>
        <div className="vm-footer__contact">
          <p>Visit &amp; contact</p>
          <address>
            {contact.address[0]}
            <br />
            {contact.address[1]}
          </address>
          <a href={`tel:${contact.tel}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
      <div className="vm-footer__legal">
        <span>
          © {new Date().getFullYear()} {brand.legal}
        </span>
        <span className="vm-footer__disc">{disclaimer}</span>
      </div>
    </footer>
  );
}
