import type { Metadata } from "next";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Checks, Head, RiskNote } from "@/components/site/blocks";
import { MediaSplit } from "@/components/site/motion";
import { GoalRouter, PlanSteps } from "@/components/site/services-pieces";
import { ServiceBento } from "@/components/site/service-bento";
import { FaqList } from "@/components/brand/faq-list";
import { disclaimer } from "@/content/berij";

export const metadata: Metadata = {
  title: "Financial services | Berij Financial Services",
  description: "Advisory and portfolio management, mutual funds, insurance, unlisted shares and live trading streams, from the people who teach you the market.",
};

const SERVICE_FAQ = [
  { q: "Do I have to take a course to use your services?", a: "No. The services stand on their own. Many people do both, because it helps to understand the advice you're given." },
  { q: "How do I get started?", a: "Book a consultation by phone, WhatsApp or email. The first conversation is about your goals and situation, not a product." },
  { q: "Do you guarantee returns?", a: "No. Investments in the securities market carry risk and returns are never guaranteed. We'll always explain the risks before you decide." },
  { q: "Can I meet you in person?", a: "Yes. Visit our office in Shahupuri, Kolhapur, or talk to us online if you're further away." },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }]}
        title="Ready to invest?"
        accent="We're still here."
        lede="Berij's investment and protection services sit beside the classroom, so the advice you receive is the kind you've learned to question."
        actions={[{ href: "/contact", label: "Book a consultation" }, { href: "#all", label: "See all services" }]}
        side={<GoalRouter />}
      />

      <Band id="all">
        <Head title="Everything under" accent="one roof." lede="From learning the market to investing and protecting what you build." />
        <ServiceBento />
        <RiskNote>{disclaimer}</RiskNote>
      </Band>

      <Band tone="ink">
        <Head title="How we" accent="work with you." lede="Every service starts the same way: with your goals, not a product." />
        <PlanSteps />
      </Band>

      <Band>
        <MediaSplit
          media={{ type: "image", src: "/media/courses/dark-duo.webp" }}
          chips={[{ icon: "person", text: "Founder-led" }, { icon: "pin", text: "Shahupuri, Kolhapur" }]}
          flip
        >
          <Head title="Advice from the people" accent="who teach you." lede="The same team that teaches the market looks after your investments, so every recommendation comes with its reasoning." />
          <Checks items={["Your goals and time horizon come first", "Every option explained, including what could go wrong", "Reviewed with you as markets and life change"]} />
        </MediaSplit>
      </Band>

      <FaqList items={SERVICE_FAQ} title={<>Before you <span className="bj-em">invest.</span></>} lede="Common questions about Berij's financial services." />
    </PageShell>
  );
}
