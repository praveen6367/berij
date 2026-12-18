import type { Metadata } from "next";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { CoursesBento } from "@/components/site/courses-bento";
import { TopicAccordion } from "@/components/site/topic-accordion";
import { Band, Head } from "@/components/site/blocks";
import { CourseCompare } from "@/components/site/course-compare";
import { PathSteps } from "@/components/site/motion";
import { CourseUnlock } from "@/components/brand/course-unlock";
import { FaqList } from "@/components/brand/faq-list";
import { COURSES, TOPICS } from "@/content/site";
import { faq } from "@/content/berij";
import "@/styles/berij-courses.css";

export const metadata: Metadata = {
  title: "Stock market courses | Berij Financial Services",
  description: "Learn the stock market from the basics to advanced, offline in Kolhapur, live online, or one-to-one with a mentor. Theory first, then real practice.",
};

export default function CoursesPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/courses", label: "Courses" }]}
        title="Learn the market"
        accent="as it really works."
        lede="Three ways to learn, one approach: understand the theory first, then practise it in the live market beside your mentors."
        actions={[{ href: "#programs", label: "See the courses" }, { href: "/contact", label: "Talk to a mentor" }]}
        art={<CoursesBento />}
      />

      <div id="programs"><CourseUnlock /></div>

      <Band tone="tint" id="compare">
        <Head title="Side by" accent="side." lede="Everything that differs between the three, in one place. Not sure? Answer two questions and we'll point to one." />
        <CourseCompare courses={COURSES} />
      </Band>

      <Band>
        <Head title="What you'll" accent="learn." lede="Every course runs basic to advanced. These are the threads that run through it." />
        <TopicAccordion items={TOPICS} />
      </Band>

      <Band tone="ink">
        <Head title="Theory first." accent="Then the real thing." lede="How every Berij course is put together, from the first class to trading on your own." />
        <PathSteps items={[
          { title: "Start from zero", body: "No experience needed. The first classes explain how the market and its participants work.", meta: "Week 1", icon: "spark" },
          { title: "Build the theory", body: "Analysis, strategy and risk, taught in order so each idea rests on the last.", meta: "Theory phase", icon: "book" },
          { title: "Practise live", body: "Apply it in the live market with your mentors reviewing your reasoning, not just your results.", meta: "Practical phase", icon: "live" },
          { title: "Keep the support", body: "Your mentors and the Berij community stay with you after the course ends.", meta: "After", icon: "people" },
        ]} />
      </Band>

      <FaqList items={faq} />
    </PageShell>
  );
}
