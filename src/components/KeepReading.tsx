import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { guideCover, postCover } from "@/lib/covers";
import { ArticleCard, formatDate, Section, TextLink } from "@/components/ui";

/** Three more things to read at the end of an article or guide, so no page is a dead end. */
export default function KeepReading({ exclude, prefer }: { exclude: string; prefer: "news" | "guides" }) {
  const posts = [...news]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({ href: `/news/${p.slug}`, title: p.title, kicker: `${p.category} · ${formatDate(p.date)}`, cover: postCover(p) }));
  const guides = resources.map((r) => ({ href: `/resources/${r.slug}`, title: r.title, kicker: "Guide", cover: guideCover(r) }));
  const items = (prefer === "guides" ? [...guides, ...posts] : [...posts, ...guides]).filter((a) => a.href !== exclude).slice(0, 3);
  if (!items.length) return null;
  return (
    <Section className="border-t border-hair">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="m-0 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-4xl">Keep reading</h2>
        <TextLink href="/news" className="text-sm md:text-[15px]">All news and guides</TextLink>
      </div>
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {items.map((a, i) => (
          <ArticleCard key={a.href} href={a.href} cover={a.cover} kicker={a.kicker} title={a.title} index={i} />
        ))}
      </div>
    </Section>
  );
}
