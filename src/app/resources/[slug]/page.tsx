import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";
import { getResource, resources } from "@/content/resources";
import { site } from "@/config/site";
import { readingTime } from "@/lib/covers";
import { Article, ArticleHeader, DotList, Eyebrow, JoinCard } from "@/components/ui";
import KeepReading from "@/components/KeepReading";
import ShareButtons from "@/components/ShareButtons";
import WhatsAppCta from "@/components/WhatsAppCta";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const r = getResource((await props.params).slug);
  return r ? pageMeta({ title: r.title, description: r.summary, path: `/resources/${r.slug}` }) : {};
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// These pages are prerendered and small, so navigation waits for the content rather than showing a
// skeleton: the page-open transition then reveals the real page instead of a placeholder.
export const instant = false;

export default async function Guide({ params }: PageProps<"/resources/[slug]">) {
  const r = getResource((await params).slug);
  if (!r) notFound();
  const n = resources.findIndex((x) => x.slug === r.slug);
  const words = r.sections.flatMap((s) => [s.heading, ...s.points]).join(" ");
  return (
    <>
      <ArticleHeader
        back={{ href: "/news", label: "News & Resources" }}
        meta={`${r.category} ${n + 1} of ${resources.length} · ${readingTime(words)}`}
        title={r.title}
        intro={r.summary}
      />
      <Article
        aside={
          <>
            {r.sections.length > 1 && (
              <nav aria-label="On this page" className="hidden flex-col gap-3 border-l-2 border-hair pl-5 lg:flex">
                <Eyebrow>On this page</Eyebrow>
                <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {r.sections.map((s, k) => (
                    <li key={s.heading}>
                      <a href={`#${anchor(s.heading)}`} className="flex gap-2.5 text-[15px] leading-[1.45] text-grey transition-colors hover:text-ink">
                        <span className="tabular-nums text-stone">{String(k + 1).padStart(2, "0")}</span>
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <JoinCard>
              <WhatsAppCta location="guide-aside" label="Join the channel" arrow className="w-full" />
            </JoinCard>
          </>
        }
      >
        {r.sections.map((s, k) => (
          <div key={s.heading} id={anchor(s.heading)} className="flex scroll-mt-24 flex-col gap-5">
            <h2 className="m-0 flex items-baseline gap-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[34px]">
              <span className="font-sans text-base font-semibold tabular-nums text-accent-ink md:text-lg">{String(k + 1).padStart(2, "0")}</span>
              {s.heading}
            </h2>
            <DotList items={s.points} />
          </div>
        ))}
        <ShareButtons url={`${site.url}/resources/${r.slug}`} title={r.title} />
      </Article>
      <KeepReading exclude={`/resources/${r.slug}`} prefer="guides" />
    </>
  );
}
