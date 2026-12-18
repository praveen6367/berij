import type { Metadata } from "next";
import { SceneArt } from "@/components/site/iso-art";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Head } from "@/components/site/blocks";
import { ScrollWords } from "@/components/site/motion";
import { AboutCollage, OneRoof, Principles } from "@/components/site/about-pieces";
import { WhyBento } from "@/components/brand/why-bento";
import { DepthStatement } from "@/components/noir/depth-statement";
import { Numbers } from "@/components/brand/numbers";
import { brand, mentors, mission, why } from "@/content/berij";
import type { IconKey } from "@/content/site";
import "@/components/noir/noir.css";
import "@/styles/berij-why.css";
import "@/styles/berij-depth.css";
import "@/styles/berij-numbers.css";

export const metadata: Metadata = {
  title: "About Berij | Berij Financial Services",
  description: brand.mission,
};

const WHY_ICONS: Record<string, IconKey> = { practice: "live", roof: "grid", lifetime: "book", network: "people", levels: "chart", transparent: "shield" };

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/about", label: "About" }]}
        title="Understanding first."
        accent="Wealth follows."
        lede="Berij Financial Services brings stock market education, live market practice and investment services together in Kolhapur, so learning and investing happen under one roof."
        actions={[{ href: "#founders", label: "Meet the founders" }, { href: "/contact", label: "Visit us" }]}
        art={<AboutCollage people={mentors.map((m) => ({ name: m.name, role: m.role }))} />}
      />

      <Band>
        <ScrollWords text={brand.mission} by="Our mission" />
      </Band>

      <Band tone="tint">
        <Head title={mission.title} />
        <div className="bp-vs" data-reveal="stagger">
          <div className="bp-vs__no">
            <span className="bp-vs__art"><SceneArt k="help" /></span>
            <h3>{mission.without.label}</h3>
            <ul>{mission.without.rows.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div className="bp-vs__yes">
            <span className="bp-vs__art"><SceneArt k="shield" /></span>
            <h3>{mission.with.label}</h3>
            <ul>{mission.with.rows.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </Band>

      <Band>
        <Head title="What we" accent="stand for." lede="The principles behind every class and every conversation about your money." />
        <Principles items={why.map((w) => ({ icon: WHY_ICONS[w.key], title: w.title, body: w.body }))} />
      </Band>

      <Band tone="ink">
        <Head title="One roof." accent="Three rooms." lede="The people who teach you are the people you can practise and invest with, so nothing you're told arrives without its reasoning." center />
        <OneRoof />
      </Band>

      <WhyBento />
      <DepthStatement />
      <Numbers />
    </PageShell>
  );
}
