import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { PageHeader, Section } from "@/components/ui";
import WhatsAppCta from "@/components/WhatsAppCta";
import QrCode from "@/components/QrCode";

export const metadata: Metadata = {
  title: "Opportunity Desk",
  description: "Scholarships, fellowships, internships, volunteering, research and training opportunities, shared through our WhatsApp channel.",
};

const kinds = [
  "Scholarships and fellowships",
  "Internships and graduate programmes",
  "Volunteering opportunities",
  "Research opportunities",
  "Training and professional development",
  "Conferences and other opportunities",
];

export default function OpportunityDesk() {
  return (
    <>
      <PageHeader
        eyebrow="Opportunity Desk"
        title="Find opportunities. Get guidance. Take the next step."
        intro="We share opportunities through our WhatsApp channel, with links to official application portals."
      />
      <Section title="What you will find">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {kinds.map((k) => (
            <li key={k} className="rounded-xl border border-line bg-white px-4 py-3 font-medium text-indigo">{k}</li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-muted">
          Each post follows the same format: title, provider, who is eligible, the deadline and a link to apply. AGA lists opportunities but does not run them, so always confirm details on the official page.
        </p>
      </Section>

      <Section title="How to join">
        <div className="grid items-center gap-8 rounded-3xl bg-gold-soft p-8 md:grid-cols-[1fr_auto]">
          <div>
            <ol className="list-decimal space-y-2 pl-5 text-ink/85">
              <li>Open the channel using the button below, or scan the QR code with your phone.</li>
              <li>Tap <strong>Follow</strong> in WhatsApp.</li>
              <li>Turn on notifications so you see new posts.</li>
            </ol>
            <WhatsAppCta location="opportunity-desk" fallbackToDesk={false} className="mt-6" />
            {!site.whatsappChannelUrl && (
              <p className="mt-3 text-sm text-muted">The channel link will appear here once it is published.</p>
            )}
          </div>
          {site.whatsappChannelUrl && (
            <div className="hidden md:block">
              <QrCode value={site.whatsappChannelUrl} />
              <p className="mt-2 text-center text-sm text-muted">Scan on your phone</p>
            </div>
          )}
        </div>
      </Section>

      <Section title="What is coming">
        <p className="max-w-3xl text-muted">
          A full searchable Opportunity Desk is coming soon, with search and filters by category, eligibility, location and deadline.{" "}
          <Link href="/newsletter" className="font-semibold text-indigo underline">Subscribe to our newsletter</Link> and we will tell you when it launches.
        </p>
        <p className="mt-4 max-w-3xl text-muted">
          Until then, the channel is a one-way broadcast: AGA posts and you read and react. Only WhatsApp users can follow it.
        </p>
      </Section>
    </>
  );
}
