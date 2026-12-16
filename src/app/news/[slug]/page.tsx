import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, news } from "@/content/posts";
import { site } from "@/config/site";
import { Article, ArticleHeader, ButtonLink, formatDate } from "@/components/ui";
import ShareButtons from "@/components/ShareButtons";
import WhatsAppCta from "@/components/WhatsAppCta";

export function generateStaticParams() {
  return news.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/news/[slug]">): Promise<Metadata> {
  const p = getPost((await props.params).slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function Post(props: PageProps<"/news/[slug]">) {
  const p = getPost((await props.params).slug);
  if (!p) notFound();
  return (
    <>
      <ArticleHeader
        back={{ href: "/news", label: "News & Resources" }}
        meta={`${p.category} · ${formatDate(p.date)}`}
        title={p.title}
      />
      <Article>
        {p.body.map((para, i) => (
          <p key={i} className="m-0 max-w-[680px] text-[17px] leading-[1.6] md:text-lg">{para}</p>
        ))}
        <div className="flex flex-wrap gap-3">
          <WhatsAppCta location="news-post" arrow className="!h-14 !px-7 !text-base" />
          <ButtonLink href="/newsletter" variant="outline">Subscribe to our newsletter</ButtonLink>
        </div>
        <ShareButtons url={`${site.url}/news/${p.slug}`} title={p.title} />
      </Article>
    </>
  );
}
