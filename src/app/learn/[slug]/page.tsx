import type { Metadata } from "next";
import { SceneArt } from "@/components/site/iso-art";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/shell";
import { PageHero } from "@/components/site/page-hero";
import { Band, Head, RiskNote } from "@/components/site/blocks";
import { CoverArt } from "@/components/site/hero-art";
import { ReadProgress } from "@/components/site/motion";
import { MiniArt } from "@/components/site/mini-art";
import { ArticleAside, Toc } from "@/components/site/article-aside";
import { ARTICLES } from "@/content/articles";
import { disclaimer } from "@/content/berij";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  return a ? { title: `${a.title} | Berij Learn`, description: a.dek } : {};
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) notFound();
  const heads = a.body.filter((b) => b.h).map((b) => b.h!);
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <PageShell>
      <ReadProgress />
      <PageHero
        crumbs={[{ href: "/learn", label: "Learn" }, { href: `/learn/${a.slug}`, label: a.tag }]}
        title={a.hero[0]}
        accent={a.hero[1]}
        lede={a.dek}
        art={<CoverArt k={a.icon} />}
        facts={[{ k: "Topic", v: a.tag }, { k: "Reading time", v: `${a.mins} minutes` }, { k: "Written by", v: "The Berij team" }]}
      />
      <Band>
        <div className="bp-article">
          <Toc items={heads.map((h) => ({ id: anchor(h), label: h }))} />
          <article className="bp-prose" data-reveal>
            {a.body.map((b, i) => (
              <div key={i}>
                {b.h && <h2 id={anchor(b.h)}>{b.h}</h2>}
                {b.p && <p>{b.p}</p>}
                {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {b.note && <p className="bp-callout"><span className="bp-callout__ic"><MiniArt k="spark" /></span>{b.note}</p>}
              </div>
            ))}
            <RiskNote>{disclaimer}</RiskNote>
          </article>
          <ArticleAside title={a.title} />
        </div>
      </Band>
      <Band tone="tint">
        <Head title="Read" accent="next." />
        <div className="bp-posts" data-reveal="stagger">
          {more.map((p) => (
            <Link key={p.slug} href={`/learn/${p.slug}`} className="bp-post">
              <span className="bp-post__cover"><SceneArt k={p.icon} /></span>
              <span className="bp-post__tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.dek}</p>
              <span className="bp-post__meta">{p.mins} min read</span>
            </Link>
          ))}
        </div>
      </Band>
    </PageShell>
  );
}
