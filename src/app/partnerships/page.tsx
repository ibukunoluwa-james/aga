import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Partnerships", description: "Partner with AGA to widen access to opportunities." };

export default function Partnerships() {
  return (
    <>
      <PageHeader eyebrow="Partnerships" title="Work with us to widen access" intro="We collaborate with institutions, organisations, foundations, sponsors and development partners." />
      <Section title="Start a conversation"><ContactForm type="partnership" /></Section>
    </>
  );
}
