import Link from "next/link";
import { Menu } from "lucide-react";
import { nav } from "@/config/site";
import WhatsAppCta from "./WhatsAppCta";
import { LogoMark } from "./Logo";

const link = "inline-flex min-h-12 items-center rounded-md px-3 text-sm font-semibold hover:bg-surface-warm";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-outline bg-surface">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-accent-gold focus:px-3 focus:py-2 focus:text-primary"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 lg:gap-6 lg:px-8 lg:py-4">
        <Link href="/" className="flex min-h-12 min-w-0 shrink-0 items-center gap-2 rounded-sm lg:gap-3">
          <LogoMark />
          <span className="flex min-w-0 flex-col">
            <span className="font-display text-lg font-bold leading-none text-primary lg:text-xl">AGA</span>
            <span className="truncate text-xs font-semibold leading-tight text-on-surface-muted">African Genius Accelerator</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`${link} ${n.emphasis ? "text-teal-dark hover:bg-teal-soft" : "text-primary"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <WhatsAppCta location="header" small className="max-w-[9.5rem] sm:max-w-none" />
          {/* CSS-only mobile menu, works without JavaScript */}
          <details className="group lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="flex h-12 w-12 cursor-pointer list-none items-center justify-center rounded-md border border-outline bg-surface text-primary hover:bg-surface-warm [&::-webkit-details-marker]:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full border-b border-t border-outline bg-surface px-5 py-4 shadow-lg"
            >
              <ul className="flex flex-col gap-1">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className={`flex min-h-12 items-center rounded-md px-3 text-[15px] font-semibold hover:bg-surface-warm ${n.emphasis ? "text-teal-dark" : "text-primary"}`}
                    >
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
