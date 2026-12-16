import type { Metadata } from "next";
import { site } from "@/config/site";
import { FormCard, PageHeader, Section } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with AGA." };

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="We would like to hear from you" />
      <Section tone="panel">
        <FormCard>
          <div className="flex flex-col gap-5">
            {site.contactEmail && (
              <p className="m-0 text-grey">
                Or email us at <a className="font-semibold text-ink underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
              </p>
            )}
            <ContactForm type="contact" />
          </div>
        </FormCard>
      </Section>
    </>
  );
}
