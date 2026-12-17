"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brand, contact, disclaimer, policies, socials } from "@/content/berij";
import { MARKS } from "@/content/social-icons";
import { useTheme } from "@/lib/theme";
import { BrandLogo } from "./brand";

gsap.registerPlugin(ScrollTrigger);

/** a moving mesh in Berij greens, pale at the top so the headline reads */
const MESH = ["#e7f1f7", "#2b5ad5", "#72d5f7", "#0d249e", "#ebf4f8"];
const MESH_DARK = ["#000000", "#050b29", "#010107", "#112567", "#01040f"];

/** a polygon with rounded corners, as a path */
function roundPoly(pts: [number, number][], r: number) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const [px, py] = pts[(i + n - 1) % n], [cx, cy] = pts[i], [nx, ny] = pts[(i + 1) % n];
    const l1 = Math.hypot(px - cx, py - cy), l2 = Math.hypot(nx - cx, ny - cy);
    if (!l1 || !l2) return "";
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const ax = cx + ((px - cx) * rr) / l1, ay = cy + ((py - cy) * rr) / l1;
    const bx = cx + ((nx - cx) * rr) / l2, by = cy + ((ny - cy) * rr) / l2;
    d += `${i ? "L" : "M"}${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx} ${cy} ${bx.toFixed(1)} ${by.toFixed(1)} `;
  }
  return d + "Z";
}

const EXPLORE = [
  { label: "About Berij", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Learn", href: "/learn" },
  { label: "Calculators", href: "/tools" },
  { label: "Community", href: "/community" },
  { label: "Help & FAQ", href: "/help" },
  { label: "Contact", href: "/contact" },
];
const COURSES = [
  { label: "Offline batch · Kolhapur", href: "/courses/offline" },
  { label: "Online batch · anywhere", href: "/courses/online" },
  { label: "One-to-one mentorship", href: "/courses/mentorship" },
  { label: "Compare all courses", href: "/courses" },
];

/** The closing: a call to action on a moving green mesh, with the footer's cards rising over it. */
export function Closing() {
  const root = useRef<HTMLElement>(null);
  const brandBox = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState({ w: 0, h: 0, top: "", bottom: "" });
  const [live, setLive] = useState(false);
  const theme = useTheme();

  // the brand card is two pieces split by a slanted gap
  useEffect(() => {
    const el = brandBox.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      const a = 128, slope = Math.min(34, w * 0.08), gap = 10;
      setShape({
        w, h,
        top: roundPoly([[0, 0], [w, 0], [w, a - slope], [0, a]], 24),
        bottom: roundPoly([[0, a + gap], [w, a - slope + gap], [w, h], [0, h]], 24),
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".bjz-word", { yPercent: 110, duration: 1.3, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 70%" } });
      gsap.from(".bjz-side > *", { y: 24, opacity: 0, filter: "blur(8px)", duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 65%" } });
      // the footer cards slide up over the gradient as you reach the end
      gsap.fromTo(".bjz-card", { y: 140 }, {
        y: 0, ease: "none", stagger: 0.04,
        scrollTrigger: { trigger: ".bjz-foot", start: "top bottom", end: "top 45%", scrub: 1 },
      });
      gsap.from(".bjz-col", { opacity: 0, y: 20, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".bjz-foot", start: "top 75%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  const words = ["Take", "the", "first", "step."];

  return (
    <section ref={root} id="contact" className="bjz" aria-labelledby="bjz-title">
      <div className="bjz-mesh" aria-hidden>
        <MeshGradient colors={theme === "dark" ? MESH_DARK : MESH} distortion={1} swirl={0.7} grainMixer={0} grainOverlay={0} speed={live ? 0.55 : 0} maxPixelCount={1600 * 900} style={{ width: "100%", height: "100%" }} />
      </div>

      <div className="bjz-cta">
        <h2 id="bjz-title">
          {words.map((w, i) => (
            <span key={w}><span className="bjz-mask"><span className="bjz-word">{w}</span></span>{i < words.length - 1 ? " " : ""}</span>
          ))}
        </h2>
        <div className="bjz-side">
          <p>No trading experience needed. Start with the basics, practise live with your mentors, and keep their support long after the course.</p>
          <div className="bjz-btns">
            <Link className="bj-btn bj-btn--dark bj-btn--sm" href="/courses">Explore the courses</Link>
            <a className="bj-btn bj-btn--light bj-btn--sm" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </div>

      <footer className="bjz-foot">
        <div className="bjz-card bjz-links">
          <div className="bjz-cols">
            <nav className="bjz-col" aria-label="Explore">
              <span className="bjz-tag">Explore</span>
              {EXPLORE.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
            </nav>
            <nav className="bjz-col" aria-label="Courses">
              <span className="bjz-tag">Courses</span>
              {COURSES.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
            </nav>
            <nav className="bjz-col" aria-label="Follow Berij">
              <span className="bjz-tag">Follow</span>
              {socials.map((s) => <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
            </nav>
          </div>
          <div className="bjz-visit bjz-col">
            <span className="bjz-tag">Visit</span>
            <address>{contact.address.join(", ")}</address>
            <a href={`tel:${contact.tel}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>

        <div ref={brandBox} className="bjz-card bjz-brand">
          <svg className="bjz-brand__bg" width={shape.w} height={shape.h} aria-hidden>
            <path d={shape.top} />
            <path d={shape.bottom} />
          </svg>
          <div className="bjz-brand__logo">
            <BrandLogo height={42} className="bjz-logo bjz-logo--ink" />
            <BrandLogo tone="white" height={42} className="bjz-logo bjz-logo--white" />
          </div>
          <div className="bjz-brand__body">
            <nav className="bjz-legal" aria-label="Policies">
              {policies.map((p) => <a key={p.label} href={p.href}>{p.label}</a>)}
            </nav>
            <p className="bjz-disc">{disclaimer}</p>
            <div className="bjz-copy">
              <span>© {new Date().getFullYear()} {brand.legal}</span>
              <span className="bjz-social">
                {(["linkedin", "instagram", "youtube"] as const).map((k) => {
                  const s = socials.find((x) => x.key === k)!;
                  return (
                    <a key={k} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Berij on ${s.label}`}>
                      <svg viewBox="0 0 24 24" aria-hidden><path d={MARKS[k].d} /></svg>
                    </a>
                  );
                })}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
