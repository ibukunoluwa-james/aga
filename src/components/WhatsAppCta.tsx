"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { site } from "@/config/site";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
  }
}

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors duration-150";

/**
 * Spec F22/F24: join button that fires an analytics event on every click.
 * `fallbackToDesk`: until the channel link is set, point to the Opportunity Desk page
 * instead of showing a dead button (use false on the Desk page itself).
 */
export default function WhatsAppCta({
  location,
  label = "Join our WhatsApp channel",
  className = "",
  fallbackToDesk = true,
  small = false,
}: {
  location: string;
  label?: string;
  className?: string;
  fallbackToDesk?: boolean;
  small?: boolean;
}) {
  const colours = "bg-accent-gold text-primary hover:bg-accent-gold-hover";
  const size = small ? "px-3 text-xs sm:px-5 sm:text-[15px]" : "";
  const content = (
    <>
      <MessageCircle size={20} aria-hidden="true" className="shrink-0" />
      <span className="text-left leading-tight">{label}</span>
    </>
  );
  if (!site.whatsappChannelUrl) {
    if (!fallbackToDesk) {
      return (
        <span aria-disabled="true" className={`${base} cursor-not-allowed bg-outline text-on-surface-muted ${className}`}>
          WhatsApp channel launching soon
        </span>
      );
    }
    return (
      <Link href="/opportunity-desk" className={`${base} ${colours} ${size} ${className}`}>
        {content}
      </Link>
    );
  }
  return (
    <a
      href={site.whatsappChannelUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => window.plausible?.("WhatsApp Join Click", { props: { location } })}
      className={`${base} ${colours} ${size} ${className}`}
    >
      {content}
    </a>
  );
}
