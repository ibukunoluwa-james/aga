import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getResource, resources } from "@/content/resources";
import { site } from "@/config/site";
import { PageHeader, Prose } from "@/components/ui";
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
      <PageHeader eyebrow={r.category} title={r.title} intro={r.summary} />
      <Prose>
        {r.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
        <div className="mt-8"><ShareButtons url={`${site.url}/resources/${r.slug}`} title={r.title} /></div>
      </Prose>
    </>
  );
}
