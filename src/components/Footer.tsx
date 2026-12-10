import Link from "next/link";
import { nav, site } from "@/config/site";
import WhatsAppCta from "./WhatsAppCta";

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  const links = nav.filter((n) => n.href !== "/contact");
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 pb-8 pt-12 md:gap-14 md:px-16 md:pb-10 md:pt-[72px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] md:gap-10">
          <div className="flex flex-col gap-3">
            <div className="text-[22px] font-semibold tracking-[0.04em] md:text-2xl">AGA</div>
            <div className="text-[15px] leading-[1.6] text-warm">Accelerating potential. Expanding access. Enabling impact.</div>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3 text-[15px] md:gap-[10px]">
            {links.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 text-[15px] md:gap-[10px]">
            <div className="font-semibold">Contact</div>
            {site.contactEmail ? (
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            ) : (
              <Link href="/contact">Get in touch</Link>
            )}
            <WhatsAppCta location="footer" variant="light" label="Join our WhatsApp channel" className="!h-auto !justify-start !bg-transparent !p-0 !font-normal !text-white" />
            {social.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-footline pt-5 text-[13px] text-warm md:flex-row md:items-center md:justify-between md:pt-6">
          <span>© {site.name}</span>
          <span className="flex gap-5">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
