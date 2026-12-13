import type { Metadata } from "next";
import { SceneArt } from "@/components/site/iso-art";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import Link from "next/link";
import { Band, Head } from "@/components/site/blocks";
import { Calculators } from "@/components/site/calculators";
import { Lessons, QuestionPicker } from "@/components/site/tools-pieces";
import { contact } from "@/content/berij";

export const metadata: Metadata = {
  title: "Investment calculators | Berij Financial Services",
  description: "Free SIP, lumpsum and position-size calculators to make the numbers behind investing and trading concrete.",
};

export default function ToolsPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/tools", label: "Calculators" }]}
        title="Put real numbers"
        accent="behind the idea."
        lede="Free calculators for the questions learners ask most: what a monthly SIP could add up to, and how big a trade should be."
        actions={[{ href: "#calculators", label: "Open the calculators" }, { href: "#lessons", label: "What the numbers teach" }]}
        side={<QuestionPicker />}
      />
      <Band id="calculators">
        <Head title="Calculators." lede="Move the sliders. Results update as you go." />
        <Calculators />
      </Band>
      <Band tone="ink" id="lessons">
        <Head title="Three things the" accent="numbers teach." lede="Worked out live, with the same maths as the calculators above. Illustrations at constant rates, not forecasts." />
        <Lessons />
      </Band>
      <Band tone="tint">
        <Head title="From numbers" accent="to a plan." lede="A calculator answers “how much”. These help with “what should I actually do”." />
        <div className="tn" data-reveal="stagger">
          <Link href="/learn/sip-vs-lumpsum" className="tn-read">
            <span className="tn-art" aria-hidden><SceneArt k="pie" /></span>
            <span className="tn-t"><small>Guide · 5 min read</small><b>SIP or lumpsum? How to think about it</b></span>
            <span className="tn-go" aria-hidden>→</span>
          </Link>
          <Link href="/learn/risk-before-returns" className="tn-read">
            <span className="tn-art" aria-hidden><SceneArt k="shield" /></span>
            <span className="tn-t"><small>Guide · 6 min read</small><b>Risk before returns: sizing a position</b></span>
            <span className="tn-go" aria-hidden>→</span>
          </Link>
          <div className="tn-plan">
            <b>Want the numbers built around your goals?</b>
            <p>Advisory starts from what the money is for, when you&apos;ll need it and how much risk you can live with.</p>
            <div className="tn-acts">
              <Link className="bj-btn" href="/services/advisory">See advisory</Link>
              <a className="tn-wa" href={`${contact.whatsapp}?text=${encodeURIComponent("Hi Berij, I used the calculators and have a question.")}`} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </Band>
    </PageShell>
  );
}
