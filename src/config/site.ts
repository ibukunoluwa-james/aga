/**
 * Single place for site-wide settings.
 * Spec F23: the WhatsApp channel link is stored in one setting so it can be
 * changed without touching components. Until a CMS exists, set it with the
 * NEXT_PUBLIC_WHATSAPP_CHANNEL_URL environment variable.
 */
export const site = {
  name: "African Genius Accelerator",
  shortName: "AGA",
  tagline: "Accelerating Potential. Expanding Access. Enabling Impact.",
  description:
    "African Genius Accelerator (AGA) creates pathways for individuals and communities to access opportunities, develop their potential and contribute meaningfully to society.",
  /**
   * Canonical origin for links, share tags, the sitemap and structured data. Set NEXT_PUBLIC_SITE_URL to
   * the real domain; on Vercel it falls back to the project's production domain, never to localhost.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    "http://localhost:3000"
  ).replace(/\/$/, ""),
  /** [Open] The channel does not exist yet; the invite link must come from AGA. */
  whatsappChannelUrl: process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL ?? "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /** Leave a URL empty to hide that link. */
  social: {
    LinkedIn: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    X: process.env.NEXT_PUBLIC_X_URL ?? "",
    Instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    Facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
  } as Record<string, string>,
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/opportunity-desk", label: "Opportunity Desk", emphasis: true },
  { href: "/news", label: "News & Resources" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/contact", label: "Contact" },
];
