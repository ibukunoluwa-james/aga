import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getInitiative, initiatives } from "@/content/initiatives";
import { PageHeader, Section } from "@/components/ui";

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
      <PageHeader eyebrow="Initiative" title={i.name} intro={i.summary} />
      <Section title="Purpose"><p className="max-w-3xl text-lg text-grey">{i.purpose}</p></Section>
      <Section title="What we do">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-grey">
          {i.activities.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </Section>
      <Section title="Intended impact"><p className="max-w-3xl text-grey">{i.impact}</p></Section>
      {i.href && (
        <Section>
          <Link href={i.href} className="flex h-[52px] w-fit items-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white">Visit {i.name}</Link>
        </Section>
      )}
    </>
  );
}
