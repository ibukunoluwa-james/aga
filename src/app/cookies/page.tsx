import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Note, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMeta({ title: "Cookie notice", description: "How the AGA website uses cookies.", path: "/cookies" });

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Cookie notice" />
      <Section flush>
        <Note label="Draft placeholder">
          This page must be replaced with text reviewed by a qualified adviser for the jurisdictions AGA serves (for example Nigeria, South Africa, Kenya and the EU) before launch.
        </Note>
      </Section>
    </>
  );
}
