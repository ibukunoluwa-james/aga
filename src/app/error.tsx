"use client";

import { useEffect } from "react";
import StatusPage from "@/components/StatusPage";
import { ButtonLink, btnClass } from "@/components/ui";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      code="500"
      eyebrow="Something went wrong"
      title="We couldn't load this page."
      intro="This is on our side, not yours. Try again in a moment; if it keeps happening, let us know through the contact page."
    >
      <button type="button" onClick={() => retry()} className={`${btnClass("primary")} cursor-pointer`}>
        Try again
      </button>
      <ButtonLink href="/" variant="outline">Back to home</ButtonLink>
    </StatusPage>
  );
}
