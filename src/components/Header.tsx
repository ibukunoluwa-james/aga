import Link from "next/link";
import WhatsAppCta from "./WhatsAppCta";
import SiteMenu from "./SiteMenu";

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-hair bg-page">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between pl-4 pr-3 xl:h-[72px] xl:px-6">
        <Link href="/" className="site-logo flex items-baseline gap-3">
          <span className="font-display text-[22px] font-bold tracking-[0.04em] xl:text-2xl">AGA</span>
          <span className="site-tagline hidden font-display text-[11px] uppercase tracking-[0.14em] text-mute md:inline">African Genius Accelerator</span>
        </Link>

        <div className="flex items-center gap-2">
          <WhatsAppCta location="header" variant="header" label="Join our WhatsApp channel" className="max-md:hidden" />
          <WhatsAppCta location="header-mobile" variant="header" label="Join WhatsApp" className="md:hidden" />
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
