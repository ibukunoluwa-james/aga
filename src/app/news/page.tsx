import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { Cover } from "@/components/Art";
import { guideCover, postCover } from "@/lib/covers";
import { ArticleCard, Arrow, PageHeader, Section, formatDate } from "@/components/ui";

export const metadata: Metadata = pageMeta({ title: "News", description: "Updates, events and success stories from AGA.", path: "/news" });

export default function News() {
  const posts = [...news].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHeader eyebrow="News" title="News and resources" intro="Updates, events, success stories and application guides." />
      <Section flush>
        {!featured ? (
          <p className="m-0 text-grey">Nothing here yet. Check back soon.</p>
        ) : (
          <Link
            href={`/news/${featured.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl bg-ink text-white transition-colors duration-300 hover:bg-ink-soft md:flex-row"
          >
            <Cover {...postCover(featured, "clay")} className="min-h-[220px] w-full md:min-h-[380px] md:w-[44%]" />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-3.5 p-6 md:p-10 lg:p-12">
              <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-warm">
                Latest · {featured.category} · {formatDate(featured.date)}
              </span>
              <span className="text-balance font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em] md:text-[38px]">{featured.title}</span>
              <span className="max-w-[560px] text-pretty text-base leading-[1.6] text-warm md:text-[17px]">{featured.excerpt}</span>
              <span className="mt-1 inline-flex items-center gap-2 font-semibold">
                Read update <Arrow className="text-clay-soft" />
              </span>
            </div>
          </Link>
        )}
        {rest.length > 0 && (
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {rest.map((p, i) => (
              <ArticleCard
                key={p.slug}
                href={`/news/${p.slug}`}
                cover={postCover(p, i % 2 ? "soft" : "ink")}
                kicker={`${p.category} · ${formatDate(p.date)}`}
                title={p.title}
                text={p.excerpt}
                index={i % 3}
              />
            ))}
          </div>
        )}
      </Section>
      <Section title="Resources and guides">
        <p className="m-0 -mt-2 max-w-[640px] text-pretty text-[17px] leading-[1.6] text-grey md:-mt-4">
          Short, practical guides for finding and applying to opportunities. Read them before you start an application.
        </p>
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {resources.map((r, i) => (
            <ArticleCard key={r.slug} href={`/resources/${r.slug}`} cover={guideCover(r)} kicker={r.category} title={r.title} text={r.summary} index={i % 3} />
          ))}
        </div>
      </Section>
    </>
  );
}
