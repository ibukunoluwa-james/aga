import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";
import { getInitiative, initiatives } from "@/content/initiatives";
import { ButtonLink, DotList, Eyebrow, PageHeader, Section } from "@/components/ui";

export function generateStaticParams() {
  return initiatives.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/initiatives/[slug]">): Promise<Metadata> {
  const i = getInitiative((await props.params).slug);
  return i ? pageMeta({ title: i.name, description: i.summary, path: `/initiatives/${i.slug}` }) : {};
}

// These pages are prerendered and small, so navigation waits for the content rather than showing a
// skeleton: the page-open transition then reveals the real page instead of a placeholder.
export const instant = false;

export default async function InitiativeBody({ params }: PageProps<"/initiatives/[slug]">) {
  const i = getInitiative((await params).slug);
  if (!i) notFound();
  return (
    <>
      <PageHeader eyebrow="Initiative" title={i.name} intro={i.summary}>
        {i.href && (
          <ButtonLink href={i.href} arrow>
            Visit {i.name}
          </ButtonLink>
        )}
        <ButtonLink href="/initiatives" variant="outline">All initiatives</ButtonLink>
      </PageHeader>
      <Section tone="panel" title="Purpose">
        <p className="m-0 max-w-[860px] text-pretty text-lg leading-[1.6] md:text-[22px]">{i.purpose}</p>
      </Section>
      <Section title="What we do">
        <DotList items={i.activities} />
      </Section>
      <Section flush>
        <div className="box-border flex flex-col gap-3 rounded-2xl bg-accent p-7 text-white md:p-12">
          <Eyebrow className="!text-white/85">Intended impact</Eyebrow>
          <p className="m-0 max-w-[900px] text-pretty text-xl leading-[1.55] md:text-[26px] md:leading-[1.5]">{i.impact}</p>
          {i.href && (
            <div className="pt-4">
              <ButtonLink href={i.href} variant="dark" arrow>
                Go to the {i.name}
              </ButtonLink>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
