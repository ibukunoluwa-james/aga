import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { site } from "@/config/site";
import QrCode from "@/components/QrCode";
import { QrSlot } from "@/components/Art";
import WhatsAppCta from "@/components/WhatsAppCta";
import { ButtonLink, Note, NumberList, PageHeader, Section, Tile, Wrap } from "@/components/ui";

export const metadata: Metadata = pageMeta({ title: "Opportunity Desk", description: "Scholarships, fellowships, internships and more, shared first on our WhatsApp channel.", path: "/opportunity-desk" });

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
      <Section tone="panel" title="What you will find">
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {kinds.map((k) => (
            <li key={k}><Tile small title={k} /></li>
          ))}
        </ul>
        <Note>
          Each post follows the same format: title, provider, who is eligible, the deadline and a link to apply. AGA lists opportunities but does not run them, so always confirm details on the official page.
        </Note>
      </Section>

      <section id="join" className="scroll-mt-16 xl:scroll-mt-[72px]">
        <Wrap className="reveal flex flex-col gap-10 py-14 md:flex-row md:items-center md:gap-16 md:py-24">
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <h2 className="m-0 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-4xl">How to join</h2>
            <NumberList
              items={[
                site.whatsappChannelUrl
                  ? "Open the channel using the button below, or scan the QR code with your phone."
                  : "When the channel opens, use the button on this page or scan the QR code with your phone.",
                "Tap Follow in WhatsApp.",
                "Turn on notifications so you see new posts.",
              ]}
            />
            {site.whatsappChannelUrl ? (
              <div className="flex flex-wrap gap-3">
                <WhatsAppCta location="opportunity-desk" arrow />
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <p className="m-0 max-w-[560px] text-pretty text-[15px] leading-[1.6] text-grey">
                  The channel opens soon. Subscribe to the newsletter and we will let you know when it goes live.
                </p>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink href="/newsletter" arrow>Tell me when it opens</ButtonLink>
                </div>
              </div>
            )}
          </div>
          <div className="hidden md:block">
            {site.whatsappChannelUrl ? (
              <QrCode value={site.whatsappChannelUrl} />
            ) : (
              <QrSlot />
            )}
          </div>
        </Wrap>
      </section>

      <Section tone="dark" title="What is coming">
        <p className="m-0 max-w-[680px] text-[17px] leading-[1.6] text-warm md:text-lg">
          A full searchable Opportunity Desk is coming soon, with search and filters by category, eligibility, location and deadline. Subscribe to our newsletter and we will let you know.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/newsletter">Subscribe to our newsletter</ButtonLink>
        </div>
        <p className="m-0 max-w-[680px] text-sm leading-[1.6] text-warm">
          Until then, the channel is a one-way broadcast: AGA posts and you read and react. Only WhatsApp users can follow it.
        </p>
      </Section>
    </>
  );
}
