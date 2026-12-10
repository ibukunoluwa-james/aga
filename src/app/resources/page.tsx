import type { Metadata } from "next";
import { resources } from "@/content/resources";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Resources", description: "Application guides and educational resources." };

export default function Resources() {
  return (
    <>
      <PageHeader eyebrow="Resources" title="Guides to help you apply with confidence" />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <Card key={r.slug} href={`/resources/${r.slug}`} bar="bg-teal">
              <p className="text-sm text-muted">{r.category}</p>
              <h2 className="mt-1 text-lg font-bold">{r.title}</h2>
              <p className="mt-2 text-muted">{r.summary}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
