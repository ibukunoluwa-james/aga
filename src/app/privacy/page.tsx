import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <>
      <PageHeader title="Privacy policy" />
      <Prose>
        <p><strong>Draft placeholder.</strong> This page must be replaced with text reviewed by a qualified adviser for the jurisdictions AGA serves (for example Nigeria, South Africa, Kenya and the EU) before launch.</p>
      </Prose>
    </>
  );
}
