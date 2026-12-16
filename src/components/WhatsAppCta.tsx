"use client";

import Link from "next/link";
import { site } from "@/config/site";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  }
}

type Variant = "solid" | "outline" | "light" | "outline-light" | "header";

const styles: Record<Variant, string> = {
  solid: "h-[52px] gap-[10px] bg-accent px-6 text-[15px] font-semibold text-white",
  outline: "h-[52px] border border-ink px-6 text-[15px] font-semibold",
  light: "h-[52px] bg-accent px-6 text-[15px] font-semibold text-white",
  "outline-light": "h-[52px] border border-white px-6 text-[15px] font-semibold",
  header: "font-display h-11 border border-ink px-[14px] text-[13px] font-medium md:px-[18px] md:text-sm md:font-semibold",
};

/**
 * Spec F22/F24: join button that fires an analytics event on every click.
 * Until the channel link is set it points at /opportunity-desk instead of being a dead link.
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
  const cls = `flex items-center justify-center rounded-full box-border ${styles[variant]} ${className}`;
  const content = (
    <>
      {label}
      {arrow && <span aria-hidden="true">→</span>}
    </>
  );
  if (!site.whatsappChannelUrl) {
    return <Link href="/opportunity-desk" className={cls}>{content}</Link>;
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
    </a>
  );
}
