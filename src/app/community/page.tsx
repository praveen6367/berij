import type { Metadata } from "next";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Head } from "@/components/site/blocks";
import { Testimonials } from "@/components/brand/testimonials";
import { HeroArt } from "@/components/site/hero-art";
import { MediaSplit, Ticker } from "@/components/site/motion";
import { Checks } from "@/components/site/blocks";
import { socials } from "@/content/berij";
import { ChannelPicker, ChannelTiles } from "@/components/site/community-pieces";
import "@/styles/berij-testimonials.css";

export const metadata: Metadata = {
  title: "Community | Berij Financial Services",
  description: "Join Berij on Telegram, YouTube, Instagram, LinkedIn, Facebook and WhatsApp for market updates, lessons and quick reads.",
};


export default function CommunityPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/community", label: "Community" }]}
        title="Learn with people"
        accent="who get it."
        lede="The course ends; the conversation doesn't. Follow Berij for market updates, lessons and quick reads, and keep learning with people on the same path."
        art={<HeroArt kind="community" />}
        actions={[{ href: "#channels", label: "Find your channel" }, { href: socials.find((s) => s.key === "whatsapp")!.href, label: "Chat on WhatsApp", external: true }]}
      />
      <Band id="channels">
        <Head title="Pick a" accent="channel." lede="Each one does something different. Follow the ones that suit how you like to learn." />
        <ChannelTiles />
      </Band>
      <Ticker rows={[socials.map((s) => s.label), ["Market updates", "Lessons", "Quick reads", "Strategy breakdowns"]]} />
      <Band tone="tint">
        <Head title="Not sure where" accent="to start?" lede="Tell us what you want right now and we'll point you to one channel." />
        <ChannelPicker />
      </Band>
      <Band>
        <MediaSplit
          media={{ type: "image", src: "/media/courses/portrait-rutuja.webp" }}
          chips={[{ icon: "screen", text: "Lessons on YouTube" }, { icon: "spark", text: "Quick reads on Instagram" }]}
        >
          <Head title="Learning that doesn't" accent="stop at class." lede="Rutuja Desai, Berij's co-founder, shares lessons, market analysis and strategy breakdowns on YouTube and Instagram." />
          <Checks items={["Lessons and strategy breakdowns on YouTube", "Bite-sized market reads on Instagram", "Real-time updates on Telegram"]} />
        </MediaSplit>
      </Band>
      <Testimonials />
    </PageShell>
  );
}
