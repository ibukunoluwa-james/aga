import Link from "next/link";
import { nav } from "@/config/site";
import WhatsAppCta from "./WhatsAppCta";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-hair bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-gold focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between pl-4 pr-3 xl:h-[72px] xl:px-6">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="text-[22px] font-semibold tracking-[0.04em] xl:text-2xl">AGA</span>
          <span className="hidden text-[11px] uppercase tracking-[0.14em] text-mute md:inline">African Genius Accelerator</span>
        </Link>

        <nav aria-label="Primary" className="hidden gap-7 text-sm xl:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppCta location="header" variant="header" label="Join our WhatsApp channel" className="max-md:hidden" />
          <WhatsAppCta location="header-mobile" variant="header" label="Join WhatsApp" className="md:hidden" />
          {/* CSS-only menu so it works without JavaScript */}
          <details className="xl:hidden">
            <summary
              aria-label="Open menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                <path d="M3 6h16M3 11h16M3 16h16" stroke="#0A0A0A" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              </svg>
            </summary>
            <nav aria-label="Menu" className="absolute inset-x-0 top-full border-b border-hair bg-white px-5 py-3 shadow-[0_8px_24px_rgba(0,0,0,.08)]">
              <ul>
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="flex min-h-12 items-center border-b border-hair text-[15px] font-medium last:border-b-0">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
