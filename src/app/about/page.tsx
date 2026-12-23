import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { NumberBadge, NumberList, PageHeader, Panel, Section, Tile } from "@/components/ui";

export const metadata: Metadata = pageMeta({ title: "About us", description: "Who African Genius Accelerator is, what we believe and where we focus.", path: "/about" });

// Draft copy derived from the website brief. AGA should review and edit.
const values = [
  ["Access", "Opportunity should reach people wherever they are."],
  ["Inclusion", "Everyone is welcome regardless of background, qualifications or location."],
  ["Integrity", "We point to official sources and are honest about what we know."],
  ["Empowerment", "We help people take practical steps towards their goals."],
];
const objectives = [
  "Establish identity and visibility.",
  "Expand access to opportunities.",
  "Empower individuals.",
  "Build a community.",
  "Attract partnerships.",
  "Showcase impact.",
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
        <p className="m-0 max-w-[860px] text-lg leading-[1.6] md:text-[22px]">
          African Genius Accelerator (AGA) is the parent organisation under which several initiatives and programmes operate, including the Opportunity Desk. We believe individuals have enormous potential, but not everyone has equal access to the resources, networks and opportunities needed to realise it.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <Panel label="Vision">A world where access, information and guidance, not circumstance, decide who reaches their potential.</Panel>
          <Panel label="Mission">To make opportunities more visible, accessible and actionable, and to help people prepare for them.</Panel>
        </div>
      </Section>
      <Section tone="panel" title="Objectives">
        <NumberList items={objectives} />
      </Section>
      <Section title="Our values">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d]) => (
            <Tile key={t} title={t}>{d}</Tile>
          ))}
        </div>
      </Section>
      <Section tone="dark" title="Areas of focus">
        <p className="m-0 max-w-[680px] text-[17px] leading-[1.6] text-warm md:text-lg">How AGA helps, in six steps.</p>
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-3">
          {focus.map((f, i) => (
            <li key={f} className="flex items-center gap-3.5 rounded-[14px] border border-footline p-4">
              <NumberBadge n={i + 1} />
              <span className="text-base font-semibold">{f}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
