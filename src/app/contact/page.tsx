import type { Metadata } from "next";
import { SceneArt } from "@/components/site/iso-art";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Head } from "@/components/site/blocks";
import { PathSteps } from "@/components/site/motion";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { CopyChip } from "@/components/site/copy-chip";
import { contact } from "@/content/berij";

export const metadata: Metadata = {
  title: "Contact Berij | Berij Financial Services",
  description: "Call, WhatsApp, email or visit Berij Financial Services in Shahupuri, Kolhapur.",
};

const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Berij Financial Services, Shahupuri, Kolhapur");

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/contact", label: "Contact" }]}
        title="Tell us where"
        accent="you want to go."
        lede="Questions about a course, a consultation about your investments, or just a first conversation. Reach us whichever way suits you."
        actions={[{ href: contact.whatsapp, label: "Chat on WhatsApp", external: true }, { href: `tel:${contact.tel}`, label: `Call ${contact.phone}` }]}
        side={<div className="bp-formcard"><div className="bp-formcard__head"><span className="bp-formcard__dot" aria-hidden /><b>Send us a message</b><span>Opens WhatsApp with your message ready</span></div><EnquiryForm /></div>}
      />

      <Band>
        <div className="bp-contacts" data-reveal="stagger">
          {[
            { href: `tel:${contact.tel}`, art: "mentorship" as const, t: "Call", v: contact.phone, copy: contact.phone },
            { href: contact.whatsapp, art: "chat" as const, t: "WhatsApp", v: "Message the team", ext: true },
            { href: `mailto:${contact.email}`, art: "books" as const, t: "Email", v: contact.email, copy: contact.email },
            { href: MAPS, art: "about" as const, t: "Visit", v: "Shahupuri, Kolhapur", ext: true, copy: contact.address.join(", ") },
          ].map((x) => (
            <div key={x.t} className="bp-contact">
              <span className="bp-card__art"><SceneArt k={x.art} /></span>
              <a className="bp-contact__link" href={x.href} {...(x.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}><b>{x.t}</b></a>
              <span>{x.v}</span>
              {x.copy && <CopyChip value={x.copy} label={x.t === "Visit" ? "address" : x.t === "Call" ? "phone number" : "email address"} />}
            </div>
          ))}
        </div>
      </Band>

      <Band tone="ink">
        <Head title="What happens" accent="next." lede="No sales script. Just a conversation about where you are and where you want to go." />
        <PathSteps items={[
          { title: "You reach out", body: "Call, WhatsApp, email, or walk into the Kolhapur office.", icon: "mail" },
          { title: "We listen", body: "Your experience, your goals and what's worrying you about the market.", icon: "person" },
          { title: "We suggest a path", body: "A course, a consultation, or both, with the reasons explained.", icon: "spark" },
          { title: "You decide", body: "Take your time. Enrol or invest only when it feels right.", icon: "shield" },
        ]} />
      </Band>

      <Band tone="tint" id="visit">
        <div className="bp-visit" data-reveal>
          <div className="bp-map">
            <svg className="bp-map__grid" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => <path key={`v${i}`} d={`M${i * 55} 0V400`} />)}
              {Array.from({ length: 8 }, (_, i) => <path key={`h${i}`} d={`M0 ${i * 55}H600`} />)}
              <path className="road" d="M-20 330C120 300 200 250 300 190S470 110 620 60" />
              <path className="road" d="M120 -20C170 90 260 140 372 136S520 220 600 330" />
            </svg>
            <span className="bp-map__pin" aria-hidden />
          </div>
          <div className="bp-visit__copy">
            <Head title="Visit the" accent="Berij office." lede="Walk in to talk about a course or your investments, face to face." />
            <address>{contact.address.map((l) => <span key={l}>{l}<br /></span>)}</address>
            <div className="bp-visit__acts">
              <a className="bj-btn" href={MAPS} target="_blank" rel="noopener noreferrer">Get directions</a>
              <a className="bj-btn bj-btn--ghost" href={`tel:${contact.tel}`}>Call before you come</a>
            </div>
          </div>
        </div>
      </Band>
    </PageShell>
  );
}
