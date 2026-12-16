import type { Metadata } from "next";
import Link from "next/link";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { PageHeader, PhotoSlot, Section, formatDate } from "@/components/ui";

export const metadata: Metadata = { title: "News", description: "Updates, events and success stories from AGA." };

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
          <Link href={`/news/${featured.slug}`} className="flex flex-col overflow-hidden rounded-2xl bg-ink text-white md:flex-row">
            <PhotoSlot label="Image" className="min-h-[200px] w-full !rounded-none md:min-h-[360px] md:w-[44%]" />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-3.5 p-6 md:p-10">
              <span className="text-[13px] text-warm">{featured.category} · {formatDate(featured.date)}</span>
              <span className="font-display text-2xl font-semibold leading-[1.15] md:text-[34px]">{featured.title}</span>
              <span className="text-base leading-[1.6] text-warm">{featured.excerpt}</span>
              <span className="font-semibold">Read update <span className="text-clay-soft">→</span></span>
            </div>
          </Link>
        )}
        {rest.length > 0 && (
          <div className="grid gap-6 md:grid-cols-3">
            {rest.map((p) => (
              <Link key={p.slug} href={`/news/${p.slug}`} className="flex flex-col gap-3.5">
                <PhotoSlot tone="light" label="Image" className="aspect-[4/3] w-full !rounded-[14px]" />
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-accent-ink">{p.category} · {formatDate(p.date)}</span>
                <span className="font-display text-xl font-semibold leading-[1.3]">{p.title}</span>
                <span className="text-[15px] leading-[1.55] text-grey">{p.excerpt}</span>
              </Link>
            ))}
          </div>
        )}
      </Section>
      <Section title="Resources and guides">
        <div className="grid gap-6 md:grid-cols-3">
          {resources.map((r) => (
            <Link key={r.slug} href={`/resources/${r.slug}`} className="flex flex-col gap-3.5">
              <PhotoSlot tone="light" label="Image" className="aspect-[4/3] w-full !rounded-[14px]" />
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-accent-ink">{r.category}</span>
              <span className="font-display text-xl font-semibold leading-[1.3]">{r.title}</span>
              <span className="text-[15px] leading-[1.55] text-grey">{r.summary}</span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
