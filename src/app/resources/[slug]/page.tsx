import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResource, resources } from "@/content/resources";
import { site } from "@/config/site";
import { Article, ArticleHeader, DotList } from "@/components/ui";
import ShareButtons from "@/components/ShareButtons";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const r = getResource((await props.params).slug);
  return r ? { title: r.title, description: r.summary } : {};
}

export default async function ResourcePage(props: PageProps<"/resources/[slug]">) {
  const r = getResource((await props.params).slug);
  if (!r) notFound();
  return (
    <>
      <ArticleHeader
        back={{ href: "/news", label: "News & Resources" }}
        meta={r.category}
        title={r.title}
        intro={r.summary}
      />
      <Article>
        {r.sections.map((s) => (
          <div key={s.heading} className="flex flex-col gap-6">
            <h2 className="m-0 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-4xl">{s.heading}</h2>
            <DotList items={s.points} />
          </div>
        ))}
        <ShareButtons url={`${site.url}/resources/${r.slug}`} title={r.title} />
      </Article>
    </>
  );
}
