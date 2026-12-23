import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { resources } from "@/content/resources";
import { guideCover } from "@/lib/covers";
import { ArticleCard, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMeta({ title: "Resources", description: "Application guides and educational resources.", path: "/resources" });

export default function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Guides to help you apply with confidence"
        intro="Short, practical checklists for finding, checking and applying to opportunities."
      />
      <Section flush>
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {resources.map((r, i) => (
            <ArticleCard key={r.slug} href={`/resources/${r.slug}`} cover={guideCover(r)} kicker={r.category} title={r.title} text={r.summary} index={i % 3} />
          ))}
        </div>
      </Section>
    </>
  );
}
