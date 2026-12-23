import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { FormCard, PageHeader, Section } from "@/components/ui";
import { NewsletterForm } from "@/components/Forms";

export const metadata: Metadata = pageMeta({ title: "Newsletter", description: "Subscribe to AGA updates.", path: "/newsletter" });

export default function Newsletter() {
  return (
    <>
      <PageHeader eyebrow="Newsletter" title="Stay in the loop" intro="Updates from AGA, and news of the full Opportunity Desk when it launches." />
      <Section tone="panel">
        <FormCard>
          <NewsletterForm />
        </FormCard>
      </Section>
    </>
  );
}
