export type Initiative = {
  slug: string;
  name: string;
  summary: string;
  /** Tailwind classes for the initiative's own accent (AGA indigo/gold stays dominant). */
  accent: { bar: string; text: string };
  purpose: string;
  activities: string[];
  impact: string;
  href?: string;
};

/**
 * Spec F3: add a new initiative by adding an entry here; the index and
 * per-initiative pages pick it up with no redesign.
 * [Open] Only the Opportunity Desk is named in the brief. Add the others once AGA confirms them.
 */
export const initiatives: Initiative[] = [
  {
    slug: "opportunity-desk",
    name: "Opportunity Desk",
    summary:
      "Identifies opportunities, connects people to them, and gives guidance for accessing academic, professional and personal development opportunities.",
    accent: { bar: "bg-teal", text: "text-teal" },
    purpose:
      "Potential should not be limited by a lack of access, information, exposure or guidance. The Opportunity Desk makes opportunities more visible, accessible and actionable.",
    activities: [
      "Sharing scholarships and fellowships",
      "Sharing internships and graduate programmes",
      "Sharing volunteering, research, training and conference opportunities",
      "Pointing people to official application portals",
    ],
    impact:
      "More people learning about, and applying for, opportunities beyond their immediate environment.",
    href: "/opportunity-desk",
  },
];

export const getInitiative = (slug: string) =>
  initiatives.find((i) => i.slug === slug);
