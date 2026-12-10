import type { Metadata } from "next";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { Card, PageHeader, Section, formatDate } from "@/components/ui";

export const metadata: Metadata = { title: "News", description: "Updates, events and success stories from AGA." };

export default function News() {
  return (
    <>
      <PageHeader eyebrow="News" title="News and resources" intro="Updates, events, success stories and application guides." />
      <Section>
        {news.length === 0 ? (
          <p className="text-muted">Nothing here yet. Check back soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...news].sort((a, b) => b.date.localeCompare(a.date)).map((p) => (
              <Card key={p.slug} href={`/news/${p.slug}`}>
                <p className="text-sm text-muted">{p.category} · {formatDate(p.date)}</p>
                <h2 className="mt-1 text-lg font-bold">{p.title}</h2>
                <p className="mt-2 text-muted">{p.excerpt}</p>
              </Card>
            ))}
          </div>
        )}
      </Section>
      <Section title="Resources and guides">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <Card key={r.slug} href={`/resources/${r.slug}`} bar="bg-teal">
              <p className="text-sm text-muted">{r.category}</p>
              <h3 className="mt-1 text-lg font-bold">{r.title}</h3>
              <p className="mt-2 text-muted">{r.summary}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
