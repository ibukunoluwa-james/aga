import type { Metadata } from "next";
import StatusPage from "@/components/StatusPage";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      eyebrow="Page not found"
      title="This page has moved, or never existed."
      intro="Check the address, or pick up from one of the pages below. Opportunities are shared first on our WhatsApp channel."
    >
      <ButtonLink href="/">Back to home</ButtonLink>
      <ButtonLink href="/opportunity-desk" variant="outline">Opportunity Desk</ButtonLink>
    </StatusPage>
  );
}
