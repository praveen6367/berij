import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Head, RiskNote } from "@/components/site/blocks";
import { MediaSplit } from "@/components/site/motion";
import { TopicAccordion } from "@/components/site/topic-accordion";
import { PlanSteps } from "@/components/site/services-pieces";
import { NextService, ServiceGlance } from "@/components/site/service-detail-pieces";
import { ServiceIntro } from "@/components/site/service-intro";
import { SERVICES } from "@/content/site";
import type { IconKey } from "@/content/site";
import { live as liveInfo } from "@/content/berij";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.name} | Berij Financial Services`, description: s.lede };
}

const HELP_ICONS: Record<string, IconKey[]> = {
  advisory: ["person", "book", "shield", "chart"],
  funds: ["grid", "calc", "pie", "chart"],
  insurance: ["person", "shield", "help", "calc"],
  unlisted: ["rocket", "help", "shield", "book"],
  live: ["live", "people", "chart", "help"],
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const words = s.name.split(" ");
  const accent = words.pop()!;
  const isLive = s.key === "live";

  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/services", label: "Services" }, { href: `/services/${s.slug}`, label: s.name }]}
        title={words.join(" ")}
        accent={accent + "."}
        lede={s.lede}
        actions={isLive
          ? [{ href: "/courses", label: "Join a course" }, { href: "/community", label: "Join the community" }]
          : [{ href: "/contact", label: "Book a consultation" }, { href: "/services", label: "All services" }]}
        side={<ServiceGlance k={s.key} />}
      />

      <Band>
        <ServiceIntro name={s.name} forWho={s.forWho} body={s.body} icon={s.icon} />
      </Band>

      <Band tone="tint">
        <Head title="What this" accent="looks like." lede="Four things to expect. Point at one to read it." />
        <TopicAccordion items={s.helps.map((h, i) => ({ icon: HELP_ICONS[s.key][i], title: h.title, body: h.body }))} />
        <RiskNote>{s.risk}</RiskNote>
      </Band>

      {isLive ? (
        <Band>
          <MediaSplit media={{ type: "video", src: "/media/depth/screen.mp4" }} chips={[{ icon: "live", text: "Real market hours" }, { icon: "people", text: "Questions welcome" }]}>
            <Head title="Learn live," accent="through the whole session." lede={liveInfo.body} />
            <ol className="bp-session" data-reveal="stagger">
              {liveInfo.session.map((t) => <li key={t.t}><b>{t.t}</b><span>{t.l}</span></li>)}
            </ol>
          </MediaSplit>
        </Band>
      ) : (
        <Band tone="ink">
          <Head title="How we" accent="get started." lede="No forms to decode and no product pushed at you." />
          <PlanSteps />
        </Band>
      )}

      <Band>
        <Head title="Explore other" accent="services." />
        <NextService k={s.key} />
      </Band>
    </PageShell>
  );
}
