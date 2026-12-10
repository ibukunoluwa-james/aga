import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, news } from "@/content/posts";
import { site } from "@/config/site";
import { PageHeader, Prose, formatDate } from "@/components/ui";
import ShareButtons from "@/components/ShareButtons";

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
      <PageHeader eyebrow={`${p.category} · ${formatDate(p.date)}`} title={p.title} />
      <Prose>
        {p.body.map((para, i) => <p key={i}>{para}</p>)}
        <div className="mt-8"><ShareButtons url={`${site.url}/news/${p.slug}`} title={p.title} /></div>
      </Prose>
    </>
  );
}
