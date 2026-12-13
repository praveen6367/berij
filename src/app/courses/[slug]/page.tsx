import type { Metadata } from "next";
import { SceneArt } from "@/components/site/iso-art";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { CourseArt } from "@/components/site/hero-art";
import { Band, Head, RiskNote } from "@/components/site/blocks";
import { MonthTrack } from "@/components/site/motion";
import { CourseFit } from "@/components/site/course-fit";
import { CourseCard } from "@/components/site/course-card";
import { StickyEnrol } from "@/components/site/sticky-enrol";
import { TopicAccordion } from "@/components/site/topic-accordion";
import { FaqList } from "@/components/brand/faq-list";
import { COURSES, TOPICS } from "@/content/site";
import { disclaimer, mentors } from "@/content/berij";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = COURSES.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.title} (${c.batch}) | Berij Financial Services`, description: c.body };
}

const ALT: Record<string, { href: string; label: string; why: string }> = {
  offline: { href: "/courses/online", label: "the online batch", why: "If getting to Kolhapur is hard, the online batch has the same curriculum, live from anywhere." },
  online: { href: "/courses/offline", label: "the classroom batch", why: "If you'd rather learn in a room with your batchmates, the classroom batch in Kolhapur may suit you better." },
  mentorship: { href: "/courses/online", label: "the online batch", why: "If you'd rather learn in a group over four months, a batch may suit you better than a year one-to-one." },
};

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COURSES.find((x) => x.slug === slug);
  if (!c) notFound();
  const total = c.theory + c.practical;
  const team = c.mentorInfo ? [c.mentorInfo] : mentors;
  const title = c.key === "mentorship" ? "A mentor for a" : "Basic to advanced,";
  const accent = c.key === "mentorship" ? "full year." : c.key === "offline" ? "in Kolhapur." : "from anywhere.";
  const month = (n: number) => `${n} ${n > 1 ? "months" : "month"}`;

  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/courses", label: "Courses" }, { href: `/courses/${c.slug}`, label: c.batch }]}
        title={title}
        accent={accent}
        lede={c.body}
        actions={[{ href: c.enrol, label: `Enrol · ${c.fee}`, external: true }, { href: "/contact", label: "Ask a question" }]}
        art={<CourseArt kind={c.key as "offline" | "online" | "mentorship"} chip={c.mode} />}
        facts={[
          { k: "Course fee", v: c.fee },
          { k: "Duration", v: month(total) },
          { k: "Theory", v: month(c.theory) },
          { k: "Live practice", v: month(c.practical) },
          { k: "Format", v: c.mode },
        ]}
      />

      <Band>
        <Head title="Is this course" accent="for you?" lede="Tick the lines that sound like you. It takes ten seconds." />
        <CourseFit who={c.who} points={c.points} image={c.image} enrol={c.enrol} fee={c.fee} alt={ALT[c.key]} />
      </Band>

      <Band tone="tint">
        <Head title={`How your ${total} months`} accent="unfold." lede="Scroll to fill in the months: first the theory, then a longer stretch of practice in the live market." />
        <MonthTrack theory={c.theory} practical={c.practical} />
        <div className="bp-phases" data-reveal="stagger">
          <div className="bp-phase">
            <span className="bp-card__art"><SceneArt k="book" /></span>
            <div><span className="bp-phase__tag is-theory">{month(c.theory)}</span><h3>Theory</h3><p>How the market works, analysis, strategy and risk, taught in order so each idea rests on the last.</p></div>
          </div>
          <div className="bp-phase">
            <span className="bp-card__art"><SceneArt k="live" /></span>
            <div><span className="bp-phase__tag">{month(c.practical)}</span><h3>Live-market practice</h3><p>You apply it during real market hours while your {team.length > 1 ? "mentors review" : "mentor reviews"} your reasoning.</p></div>
          </div>
        </div>
      </Band>

      <Band>
        <Head title="What you'll" accent="cover." lede="From market basics to building your own portfolio." />
        <TopicAccordion items={TOPICS} />
      </Band>

      <Band tone="ink">
        <Head title="Learn" accent={team.length > 1 ? "with both founders." : `with ${team[0].name.split(" ")[0]}.`} />
        <div className={`bp-mentors${team.length > 1 ? " bp-mentors--two" : ""}`} data-reveal="stagger">
          {team.map((m) => (
            <div key={m.key} className="bp-mentor bp-mentor--dark">
              <div className="bp-mentor__img">
                <Image src={m.photo} alt={m.name} fill sizes="260px" />
                <span className="ba-glass ba-chip bp-mentor__chip"><span className="ba-chip__ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.7 5.4 2.6 7.3 8 8-5.4.7-7.3 2.6-8 8-.7-5.4-2.6-7.3-8-8 5.4-.7 7.3-2.6 8-8Z" /></svg></span>{m.role}</span>
              </div>
              <div>
                <h3>{m.name}</h3>
                <p>{m.body}</p>
                <div className="bp-mentor__creds">{m.creds.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
        <RiskNote>{disclaimer}</RiskNote>
      </Band>

      <FaqList items={c.faq} title={<>Questions about this <span className="bj-em">course.</span></>} lede="If yours isn't here, ask us on WhatsApp or call." />

      <Band tone="tint">
        <Head title="Other ways to" accent="learn." />
        <div className="bp-courses" data-reveal="stagger">
          {COURSES.filter((x) => x.key !== c.key).map((x) => <CourseCard key={x.key} c={x} />)}
          <Link href="/courses#compare" className="bp-card is-link bp-card--cta">
            <span className="bp-card__art"><SceneArt k="grid" /></span>
            <h3>Compare all three</h3>
            <p>Fees, durations and formats side by side.</p>
            <span className="bp-card__go">See the comparison →</span>
          </Link>
        </div>
      </Band>
      <StickyEnrol title={`${c.title} · ${c.batch}`} fee={c.fee} mode={c.mode} href={c.enrol} />
    </PageShell>
  );
}
