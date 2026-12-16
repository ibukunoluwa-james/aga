import type { Metadata } from "next";
import { Note, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" />
      <Section flush>
        <Note label="Draft placeholder">
          This page must be replaced with text reviewed by a qualified adviser for the jurisdictions AGA serves (for example Nigeria, South Africa, Kenya and the EU) before launch.
        </Note>
      </Section>
    </>
  );
}
