import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { site } from "@/config/site";
import { AsideBlock, FormCard, FormLayout, PageHeader, RouteLink, Section } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = pageMeta({ title: "Contact", description: "Get in touch with AGA.", path: "/contact" });

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="We would like to hear from you"
        intro="Questions, ideas and feedback all reach the AGA team. Here is where to go for the most common things."
      />
      <Section tone="panel">
        <FormLayout
          aside={
            <>
              <AsideBlock label="Find the right place">
                <div className="border-b border-warm">
                  <RouteLink href="/opportunity-desk" title="Looking for opportunities?">
                    They are posted on the Opportunity Desk, with a link to each official page.
                  </RouteLink>
                  <RouteLink href="/partnerships" title="Want to work with us?">
                    The partnership form goes straight to the people who handle partnerships.
                  </RouteLink>
                  <RouteLink href="/newsletter" title="Want regular updates?">
                    Subscribe to the newsletter for news and new guides.
                  </RouteLink>
                </div>
              </AsideBlock>
              {site.contactEmail && (
                <AsideBlock label="Email">
                  <a href={`mailto:${site.contactEmail}`} className="self-start border-b border-ink pb-0.5 font-display text-lg font-semibold transition-colors hover:border-accent hover:text-accent-ink">
                    {site.contactEmail}
                  </a>
                </AsideBlock>
              )}
            </>
          }
        >
          <FormCard>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="m-0 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[32px]">Send us a message</h2>
                <p className="m-0 text-[15px] leading-[1.55] text-grey">All fields are required. Your message goes to the AGA team, and we reply by email.</p>
              </div>
              <ContactForm type="contact" />
            </div>
          </FormCard>
        </FormLayout>
      </Section>
    </>
  );
}
