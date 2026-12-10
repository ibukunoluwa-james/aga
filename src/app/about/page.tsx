import type { Metadata } from "next";
import { Card, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "Who African Genius Accelerator is, what we believe and where we focus.",
};

// Draft copy derived from the website brief. AGA should review and edit.
const values = [
  ["Access", "Opportunity should reach people wherever they are."],
  ["Inclusion", "Everyone is welcome regardless of background, qualifications or location."],
  ["Integrity", "We point to official sources and are honest about what we know."],
  ["Empowerment", "We help people take practical steps towards their goals."],
];
const focus = [
  "Information and awareness",
  "Access and exposure",
  "Guidance and preparation",
  "Capacity development",
  "Networking and connection",
  "Empowerment",
];

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title="Accelerating potential. Expanding access. Enabling impact." />
      <Section title="Who we are">
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          African Genius Accelerator (AGA) is the parent organisation under which several initiatives and programmes operate, including the Opportunity Desk. We believe individuals have enormous potential, but not everyone has equal access to the resources, networks and opportunities needed to realise it.
        </p>
      </Section>
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <Card><h2 className="text-xl font-bold">Vision</h2><p className="mt-2 text-muted">A world where access, information and guidance, not circumstance, decide who reaches their potential.</p></Card>
          <Card bar="bg-terracotta"><h2 className="text-xl font-bold">Mission</h2><p className="mt-2 text-muted">To make opportunities more visible, accessible and actionable, and to help people prepare for them.</p></Card>
        </div>
      </Section>
      <Section title="Objectives">
        <ol className="grid max-w-3xl list-decimal gap-2 pl-5 text-muted">
          <li>Establish identity and visibility.</li>
          <li>Expand access to opportunities.</li>
          <li>Empower individuals.</li>
          <li>Build a community.</li>
          <li>Attract partnerships.</li>
          <li>Showcase impact.</li>
        </ol>
      </Section>
      <Section title="Our values">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d]) => (
            <Card key={t} bar="bg-teal"><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></Card>
          ))}
        </div>
      </Section>
      <Section title="Areas of focus">
        <ul className="flex flex-wrap gap-3">
          {focus.map((f) => (
            <li key={f} className="rounded-full bg-gold-soft px-4 py-2 text-sm font-medium text-indigo">{f}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
