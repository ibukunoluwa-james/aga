import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHeader, Section } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with AGA." };

export default function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="We would like to hear from you" />
      <Section>
        {site.contactEmail && <p className="mb-6 text-muted">Or email us at <a className="font-semibold text-indigo underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.</p>}
        <ContactForm type="contact" />
      </Section>
    </>
  );
}
