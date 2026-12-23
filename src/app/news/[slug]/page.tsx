import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";
import { getPost, news } from "@/content/posts";
import { site } from "@/config/site";
import { readingTime } from "@/lib/covers";
import Link from "next/link";
import { Article, ArticleHeader, btnClass, ButtonLink, formatDate, JoinCard } from "@/components/ui";
import KeepReading from "@/components/KeepReading";
import ShareButtons from "@/components/ShareButtons";
import WhatsAppCta from "@/components/WhatsAppCta";

export function generateStaticParams() {
  return news.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/news/[slug]">): Promise<Metadata> {
  const p = getPost((await props.params).slug);
  return p ? pageMeta({ title: p.title, description: p.excerpt, path: `/news/${p.slug}`, publishedTime: p.date }) : {};
}

// These pages are prerendered and small, so navigation waits for the content rather than showing a
// skeleton: the page-open transition then reveals the real page instead of a placeholder.
export const instant = false;

export default async function Post({ params }: PageProps<"/news/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    mainEntityOfPage: `${site.url}/news/${p.slug}`,
    image: `${site.url}/opengraph-image`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/apple-icon` } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ArticleHeader
        back={{ href: "/news", label: "News & Resources" }}
        meta={`${p.category} · ${formatDate(p.date)} · ${readingTime(p.body.join(" "))}`}
        title={p.title}
        intro={p.excerpt}
      />
      <Article
        aside={
          <JoinCard>
            <WhatsAppCta location="news-aside" label="Join the channel" arrow className="w-full" />
            <Link href="/newsletter" className={`${btnClass("outline-light")} w-full`}>Subscribe to the newsletter</Link>
          </JoinCard>
        }
      >
        {p.body.map((para, i) => (
          <p key={i} className="m-0 max-w-[680px] text-pretty text-[17px] leading-[1.7] md:text-lg">{para}</p>
        ))}
        <div className="flex flex-wrap gap-3 lg:hidden">
          <WhatsAppCta location="news-post" arrow />
          <ButtonLink href="/newsletter" variant="outline">Subscribe to our newsletter</ButtonLink>
        </div>
        <ShareButtons url={`${site.url}/news/${p.slug}`} title={p.title} />
      </Article>
      <KeepReading exclude={`/news/${p.slug}`} prefer="guides" />
    </>
  );
}
