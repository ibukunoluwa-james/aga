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
      <Section title="Purpose"><p className="max-w-3xl text-lg text-muted">{i.purpose}</p></Section>
      <Section title="What we do">
        <ul className="max-w-3xl list-disc space-y-2 pl-5 text-muted">
          {i.activities.map((a) => <li key={a}>{a}</li>)}
        </ul>
      </Section>
      <Section title="Intended impact"><p className="max-w-3xl text-muted">{i.impact}</p></Section>
      {i.href && (
        <Section>
          <Link href={i.href} className="rounded-full bg-gold px-6 py-3 font-semibold text-indigo hover:bg-[#ffbf2e]">Visit {i.name}</Link>
        </Section>
      )}
    </>
  );
}
