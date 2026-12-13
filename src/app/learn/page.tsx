import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Checks, Head } from "@/components/site/blocks";
import { Glossary, ReadingPath, TipCheck } from "@/components/site/learn-pieces";
import { MediaSplit, Ticker } from "@/components/site/motion";
import { PostList } from "@/components/site/post-list";
import { ARTICLES } from "@/content/articles";

export const metadata: Metadata = {
  title: "Learn the stock market | Berij Financial Services",
  description: "Plain-language guides to how the market works, managing risk, investing in mutual funds and staying safe from market frauds.",
};

export default function LearnPage() {
  return (
    <PageShell>
      <PageHero
        crumbs={[{ href: "/learn", label: "Learn" }]}
        title="The market,"
        accent="one idea at a time."
        lede="Short, plain-language guides from the Berij classroom. No tips, no hype: just how things work and what to watch out for."
        actions={[{ href: "#articles", label: "Browse all guides" }, { href: "#tip-check", label: "Check a tip" }]}
        side={<ReadingPath posts={["how-the-market-works", "reading-a-candlestick", "risk-before-returns"].map((k) => ARTICLES.find((a) => a.slug === k)!)} />}
      />
      <Band id="articles">
        <Head title="Guides and" accent="explainers." lede="Pick a topic, or start with the one at the top." />
        <PostList posts={ARTICLES} />
      </Band>
      <Band tone="ink" id="tip-check">
        <Head title="Got a tip?" accent="Check it first." lede="Tick anything that's true of the message you received. Most market frauds follow the same script." />
        <TipCheck />
      </Band>
      <Band tone="tint" id="glossary">
        <Head title="Words you'll" accent="keep hearing." lede="The market's vocabulary, in plain language. Pick a term." />
        <Glossary />
      </Band>
      <Ticker rows={[["No tips", "No hype", "Just how it works", "Risk first", "Plain language"]]} />
      <Band>
        <MediaSplit
          media={{ type: "image", src: "/media/courses/stock/online-v2.webp" }}
          chips={[{ icon: "book", text: "Theory first" }, { icon: "live", text: "Then live practice" }]}
        >
          <Head title="Reading gets you started." accent="A mentor gets you further." lede="Articles explain the ideas. A course lets you practise them in the live market with someone reviewing your reasoning." />
          <Checks items={["Basic to advanced, in order", "Live-market practice with your mentors", "Offline in Kolhapur, online, or one-to-one"]} />
          <div className="bp-more"><Link className="bj-btn" href="/courses">Explore the courses</Link></div>
        </MediaSplit>
      </Band>
    </PageShell>
  );
}
