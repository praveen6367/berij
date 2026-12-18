import { fontVars } from "./fonts";
import { SmoothScroll } from "./smooth-scroll";
import { IntroLoader } from "./intro-loader";
import { SiteHeader } from "@/components/brand/site-header";
import { Hero } from "@/components/brand/hero-carousel";
import { MarketTape } from "@/components/brand/market-tape";
import { ServicesBento } from "@/components/brand/services-bento";
import { StatsStrip } from "@/components/brand/stats-strip";
import { CourseUnlock } from "@/components/brand/course-unlock";
import { TelegramBanner } from "@/components/brand/telegram-banner";
import { TeamSection } from "@/components/brand/team-section";
import { ProMembership } from "@/components/brand/pro-membership";
import { Partners } from "@/components/brand/partners";
import { PageMesh } from "./page-mesh";
import { BerijStory } from "@/components/brand/berij-story";
import { VideoReviews } from "@/components/brand/video-reviews";
import { Testimonials } from "@/components/brand/testimonials";
import { FaqList } from "@/components/brand/faq-list";
import { SocialWall } from "@/components/brand/social-wall";
import { Closing } from "@/components/brand/closing";
import { StickyCta } from "@/components/brand/sticky-cta";
import "./noir.css";
import "@/styles/berij-hero.css";
import "@/styles/berij-story.css";
import "@/styles/berij-courses.css";
import "@/styles/berij-theme.css";
import "@/styles/berij-sections.css";
import "@/styles/berij-services.css";
import "@/styles/berij-testimonials.css";
import "@/styles/berij-faq.css";
import "@/styles/berij-social.css";
import "@/styles/berij-closing.css";
import "@/styles/berij-page-bg.css";


/**
 * Berij homepage, built on the round-1 dark design system.
 * Order follows what Berij does: hero → at a glance → courses → why Berij →
 * numbers → services → mentors → reviews → FAQ → community → act.
 */
export function Home() {
  return (
    <div className={`vm ${fontVars}`}>
      <SmoothScroll />
      <IntroLoader />
      <SiteHeader />
      <PageMesh />
      <main>
        <Hero />
        <MarketTape />
        <StatsStrip />
        <ServicesBento />
        <CourseUnlock />
        <TelegramBanner />
        <TeamSection />
        <ProMembership />
        <Partners />
        <BerijStory />
        <VideoReviews />
        <Testimonials />
        <FaqList />
        <SocialWall />
        <Closing />
      </main>
      <StickyCta />
    </div>
  );
}
