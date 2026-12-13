import type { Metadata } from "next";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, CardGrid, Head } from "@/components/site/blocks";
import { IsoArt } from "@/components/site/iso-art";

export const metadata: Metadata = { title: "Page not found | Berij Financial Services" };

export default function NotFound() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/", label: "Page not found" }]}
        title="This page"
        accent="isn't here."
        lede="The link may be old or mistyped. Everything Berij offers is still a click away: courses, services, guides and the team."
        actions={[{ href: "/", label: "Back to home" }, { href: "/contact", label: "Ask the team" }]}
        art={<div className="ba ba--iso"><IsoArt kind="courses" /></div>}
      />
      <Band>
        <Head title="Where people" accent="usually head." />
        <CardGrid
          cols={4}
          items={[
            { icon: "class", title: "Courses", body: "Offline in Kolhapur, live online, or a year of mentorship.", href: "/courses" },
            { icon: "chart", title: "Services", body: "Advisory, mutual funds, insurance and unlisted shares.", href: "/services" },
            { icon: "book", title: "Learn", body: "Plain-language guides to how the market works.", href: "/learn" },
            { icon: "help", title: "Help & FAQ", body: "Straight answers about fees, timing and enrolment.", href: "/help" },
          ]}
        />
      </Band>
    </PageShell>
  );
}
