export type Resource = {
  slug: string;
  title: string;
  summary: string;
  category: "Application guide";
  sections: { heading: string; points: string[] }[];
};

/** Spec F8: stand-alone application guides. Generic guidance; AGA editors should review and extend. */
export const resources: Resource[] = [
  {
    slug: "check-your-eligibility",
    title: "How to check whether you are eligible",
    summary: "A quick checklist to run before you spend time on an application.",
    category: "Application guide",
    sections: [
      {
        heading: "Read the official call",
        points: [
          "Open the provider's own page, not a repost, and read the eligibility section in full.",
          "Note nationality or residency rules, age limits, education level and field of study.",
          "Check the deadline and the time zone it is set in.",
        ],
      },
      {
        heading: "Match it against your situation",
        points: [
          "List each requirement and mark it met, not met or unsure.",
          "If you are unsure, email the provider and ask before you apply.",
        ],
      },
    ],
  },
  {
    slug: "prepare-your-documents",
    title: "Preparing your application documents",
    summary: "Gather what you need early so deadlines do not catch you out.",
    category: "Application guide",
    sections: [
      {
        heading: "Common documents",
        points: [
          "CV or résumé, kept to the length the provider asks for",
          "Transcripts or certificates",
          "Personal statement or motivation letter",
          "Reference letters, which referees need weeks of notice to write",
          "Passport or ID, if requested",
        ],
      },
      {
        heading: "Good habits",
        points: [
          "Keep a folder with clear file names and PDF copies ready.",
          "Ask referees early and give them the deadline and the opportunity link.",
          "Proofread, then ask someone else to read it.",
        ],
      },
    ],
  },
  {
    slug: "spot-fake-opportunities",
    title: "How to spot a fake opportunity",
    summary: "Protect yourself from scams that target people looking for opportunities.",
    category: "Application guide",
    sections: [
      {
        heading: "Warning signs",
        points: [
          "You are asked to pay a fee to be considered or to receive a prize.",
          "The offer arrives unprompted and the organisation cannot be found online.",
          "The email address uses a free provider instead of the organisation's domain.",
          "You are pressured to act immediately or keep it secret.",
        ],
      },
      {
        heading: "What to do",
        points: [
          "Find the organisation's official site yourself and apply only there.",
          "Never share passwords or bank details.",
        ],
      },
    ],
  },
];

export const getResource = (slug: string) => resources.find((r) => r.slug === slug);
