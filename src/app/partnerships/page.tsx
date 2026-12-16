import type { Metadata } from "next";
import { FormCard, PageHeader, Section } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Partnerships", description: "Partner with AGA to widen access to opportunities." };

export default function Partnerships() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title="Work with us to widen access"
        intro="We collaborate with institutions, organisations, foundations, sponsors and development partners."
      />
      <Section tone="panel">
        <FormCard>
          <div className="flex flex-col gap-5">
            <h2 className="m-0 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-4xl">Start a conversation</h2>
            <ContactForm type="partnership" />
          </div>
        </FormCard>
      </Section>
    </>
  );
}
