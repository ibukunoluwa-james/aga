import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { initiatives } from "@/content/initiatives";
import InitiativeList from "@/components/InitiativeCard";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMeta({ title: "Our initiatives", description: "The programmes that sit under African Genius Accelerator.", path: "/initiatives" });

export default function Initiatives() {
  return (
    <>
      <PageHeader
        eyebrow="Our initiatives"
        title="Programmes with a shared purpose"
        intro="Each initiative has its own focus, and all of them sit under AGA."
      />
      <Section flush>
        <InitiativeList items={initiatives} />
      </Section>
    </>
  );
}
