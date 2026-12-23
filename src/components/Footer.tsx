import Link from "next/link";
import { nav, site } from "@/config/site";
import { btnClass } from "@/components/ui";
import WhatsAppCta from "./WhatsAppCta";

const heading = "m-0 text-xs font-semibold uppercase tracking-[0.12em] text-stone";
const link = "self-start transition-colors duration-200 hover:text-clay-soft";

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  const links = nav.filter((n) => n.href !== "/contact");
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 pb-8 pt-12 md:gap-14 md:px-16 md:pb-10 md:pt-[72px]">
        {/* Spec: a "Subscribe" call to action in the header or footer */}
        <div className="flex flex-col gap-6 border-b border-footline pb-10 md:flex-row md:items-end md:justify-between md:pb-14">
          <div className="flex max-w-[560px] flex-col gap-3">
            <p className="m-0 text-balance font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[34px]">
              New opportunities and guides, straight to you.
            </p>
            <p className="m-0 text-[15px] leading-[1.6] text-warm">Subscribe to the newsletter, or follow the channel on WhatsApp.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/newsletter" className={btnClass("primary")}>Subscribe</Link>
            <WhatsAppCta location="footer-band" variant="outline-light" label="Join on WhatsApp" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10">
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <div className="font-display text-[22px] font-bold tracking-[0.04em] md:text-2xl">AGA</div>
            <div className="max-w-[320px] text-[15px] leading-[1.6] text-warm">Accelerating potential. Expanding access. Enabling impact.</div>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3 text-[15px]">
            <p className={heading}>Explore</p>
            {links.map((n) => (
              <Link key={n.href} href={n.href} className={link}>{n.label}</Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 text-[15px]">
            <p className={heading}>Contact</p>
            {site.contactEmail ? (
              <a href={`mailto:${site.contactEmail}`} className={link}>{site.contactEmail}</a>
            ) : (
              <Link href="/contact" className={link}>Get in touch</Link>
            )}
            <WhatsAppCta location="footer" variant="plain" label="WhatsApp channel" className={link} />
            {social.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className={link}>
                {name} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-footline pt-5 text-[13px] text-warm md:flex-row md:items-center md:justify-between md:pt-6">
          <span>© {site.name}</span>
          <span className="flex gap-5">
            <Link href="/privacy" className={link}>Privacy</Link>
            <Link href="/terms" className={link}>Terms</Link>
            <Link href="/cookies" className={link}>Cookies</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
