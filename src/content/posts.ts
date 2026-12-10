export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  category: "Update" | "Event" | "Success story" | "Guide";
  excerpt: string;
  body: string[]; // paragraphs
};

/**
 * Launch content for News (spec F10). Replace or extend with real posts.
 * This is a stand-in for the CMS; the shape matches the planned "News post" type.
 */
export const news: Post[] = [
  {
    slug: "opportunity-desk-on-whatsapp",
    title: "The Opportunity Desk is now on WhatsApp",
    date: "2026-12-10",
    category: "Update",
    excerpt:
      "Follow our WhatsApp channel for scholarships, fellowships, internships and more while the full searchable Opportunity Desk is being built.",
    body: [
      "The Opportunity Desk will share opportunities through a WhatsApp channel at first. Each post follows the same format: title, provider, who is eligible, deadline and a link to apply.",
      "A fuller, searchable Opportunity Desk is planned for a later release. Subscribe to our newsletter to hear when it launches.",
    ],
  },
];

export const getPost = (slug: string) => news.find((p) => p.slug === slug);
