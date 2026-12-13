import type { Metadata } from "next";
import { SceneArt } from "@/components/site/iso-art";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Head } from "@/components/site/blocks";
import { HelpCenter } from "@/components/site/help-center";
import { contact, faq, policies } from "@/content/berij";

export const metadata: Metadata = {
  title: "Help & FAQ | Berij Financial Services",
  description: "Answers about Berij's courses, enrolment, financial services and policies.",
};

const ENROL = [
  { q: "How do I enrol?", a: "Choose a course on the Courses page and press Enrol. You'll complete enrolment and payment on Berij's secure enrolment page." },
  { q: "Can I talk to someone before enrolling?", a: "Yes. Call, WhatsApp or email us, or visit the Kolhapur office. We're happy to help you pick the right course." },
  { q: "Where can I read the payment and refund terms?", a: "The enrolment & payment and refund & cancellation policies are linked at the bottom of this page." },
];
const SERVICES_FAQ = [
  { q: "Do I need to take a course to use Berij's services?", a: "No. Advisory, mutual funds, insurance and unlisted shares are available on their own." },
  { q: "Are returns guaranteed?", a: "No. Investments in the securities market are subject to market risks and returns are never guaranteed. Be wary of anyone who says otherwise." },
  { q: "How do I start with a service?", a: "Book a consultation. The first conversation is about your goals, your timeline and your comfort with risk." },
];

export default function HelpPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/help", label: "Help & FAQ" }]}
        title="Straight answers,"
        accent="before you decide."
        lede="Everything people usually ask about courses, enrolment and Berij's financial services. If your question isn't here, ask us directly."
        center
        className="bp-hero--help"
      />
      <HelpCenter groups={[
        { id: "courses-faq", label: "Courses", title: <>About the <span className="bj-em">courses.</span></>, lede: "Who they're for, what you'll learn and how long they take.", items: faq },
        { id: "enrol-faq", label: "Enrolment", title: <>Enrolment and <span className="bj-em">payment.</span></>, lede: "How to join, and where to find the terms.", items: ENROL },
        { id: "services-faq", label: "Services", title: <>Financial <span className="bj-em">services.</span></>, lede: "Advisory, mutual funds, insurance and unlisted shares.", items: SERVICES_FAQ },
      ]} />
      <Band id="ask">
        <div className="hs" data-reveal>
          <div className="hs-copy">
            <b>Still have a question?</b>
            <p>Ask it in your own words, on whichever channel suits you. No question is too basic.</p>
          </div>
          <div className="hs-ways">
            <a className="hs-way hs-way--wa" href={`${contact.whatsapp}?text=${encodeURIComponent("Hi Berij, I have a question that isn't in your FAQ:")}`} target="_blank" rel="noopener noreferrer">
              <span className="hs-way__art" aria-hidden><SceneArt k="help" /></span>
              <span><b>WhatsApp</b>Your question, ready to type</span>
            </a>
            <a className="hs-way" href={`tel:${contact.tel}`}>
              <span className="hs-way__art" aria-hidden><SceneArt k="person" /></span>
              <span><b>Call</b>{contact.phone}</span>
            </a>
            <a className="hs-way" href="/contact#visit">
              <span className="hs-way__art" aria-hidden><SceneArt k="pin" /></span>
              <span><b>Visit</b>Shahupuri, Kolhapur</span>
            </a>
          </div>
        </div>
      </Band>
      <Band tone="tint" id="policies">
        <Head title="Policies." lede="The full terms that apply to Berij's courses and services." />
        <div className="bp-policies" data-reveal="stagger">
          {policies.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer">
              {p.label}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          ))}
        </div>
      </Band>
    </PageShell>
  );
}
