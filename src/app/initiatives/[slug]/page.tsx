import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInitiative, initiatives } from "@/content/initiatives";
import { ButtonLink, DotList, Eyebrow, PageHeader, Section } from "@/components/ui";

export function generateStaticParams() {
  return initiatives.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/initiatives/[slug]">): Promise<Metadata> {
  const i = getInitiative((await props.params).slug);
  return i ? { title: i.name, description: i.summary } : {};
}

export default async function InitiativePage(props: PageProps<"/initiatives/[slug]">) {
  const i = getInitiative((await props.params).slug);
  if (!i) notFound();
  return (
    <>
      <PageHeader eyebrow="Initiative" title={i.name} intro={i.summary}>
        {i.href && <ButtonLink href={i.href}>Visit {i.name} →</ButtonLink>}
      </PageHeader>
      <Section tone="panel" title="Purpose">
        <p className="m-0 max-w-[860px] text-lg leading-[1.6] md:text-[22px]">{i.purpose}</p>
      </Section>
      <Section title="What we do">
        <DotList items={i.activities} />
      </Section>
      <Section flush>
        <div className="box-border flex flex-col gap-3 rounded-2xl bg-accent p-7 text-white md:p-12">
          <Eyebrow className="!text-warm">Intended impact</Eyebrow>
          <p className="m-0 max-w-[900px] text-xl leading-[1.55] md:text-[26px] md:leading-[1.6]">{i.impact}</p>
        </div>
      </Section>
    </>
  );
}
