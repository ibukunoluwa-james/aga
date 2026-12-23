"use client";

import Link from "next/link";
import { site } from "@/config/site";
import { Arrow, btnClass } from "@/components/ui";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  }
}

type Variant = "solid" | "outline" | "light" | "outline-light" | "header" | "plain";

const styles: Record<Variant, string> = {
  solid: btnClass("primary"),
  light: btnClass("primary"),
  outline: btnClass("outline"),
  "outline-light": btnClass("outline-light"),
  plain: "",
  header:
    "site-pill group/btn box-border flex items-center justify-center rounded-full font-display h-11 border border-ink px-[14px] text-[13px] font-medium transition-[background-color,color,scale] duration-200 hover:bg-ink hover:text-page active:scale-[0.97] md:px-[18px] md:text-sm md:font-semibold",
};

/**
 * Spec F22/F24: join button that fires an analytics event on every click.
 * Until the channel link is set it points at the "How to join" section of the
 * Opportunity Desk page instead of being a dead link.
 */
export default function WhatsAppCta({
  location,
  label = "Join our WhatsApp channel",
  variant = "solid",
  arrow = false,
  className = "",
}: {
  location: string;
  label?: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  const cls = `${styles[variant]} ${className}`;
  const content = (
    <>
      {label}
      {arrow && <Arrow />}
    </>
  );
  if (!site.whatsappChannelUrl) {
    return <Link href="/opportunity-desk#join" className={cls}>{content}</Link>;
  }
  return (
    <a
      href={site.whatsappChannelUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => window.plausible?.("WhatsApp Join Click", { props: { location } })}
      className={cls}
    >
      {content}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
