import type { Metadata } from "next";
import { initiatives } from "@/content/initiatives";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our initiatives",
  description: "The programmes through which AGA pursues its objectives.",
};

export default function Initiatives() {
  return (
    <>
      <PageHeader eyebrow="Our initiatives" title="Programmes with a shared purpose" intro="Each initiative has its own focus, and all of them sit under AGA." />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {initiatives.map((i) => (
            <Card key={i.slug} href={`/initiatives/${i.slug}`} bar={i.accent.bar}>
              <h2 className={`text-xl font-bold ${i.accent.text}`}>{i.name}</h2>
              <p className="mt-2 text-muted">{i.summary}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
