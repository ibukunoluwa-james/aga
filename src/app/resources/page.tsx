import type { Metadata } from "next";
import Link from "next/link";
import { resources } from "@/content/resources";
import { PageHeader, PhotoSlot, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Resources", description: "Application guides and educational resources." };

export default function Resources() {
  return (
    <>
      <PageHeader eyebrow="Resources" title="Guides to help you apply with confidence" />
      <Section flush>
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
