import Link from "next/link";
import { Camera, Globe, MessageCircle, Share2 } from "lucide-react";
import { nav, site } from "@/config/site";
import { LogoMark } from "./Logo";

const socialIcons: Record<string, typeof Share2> = { LinkedIn: Share2, X: Globe, Instagram: Camera, Facebook: Share2 };
const iconBtn =
  "inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary-muted text-white transition-colors duration-150 hover:bg-accent-gold hover:text-primary";

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="bg-primary pb-10 pt-14 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex items-center gap-3">
              <LogoMark inverted />
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold leading-none">AGA</span>
                <span className="text-xs font-semibold leading-tight text-primary-soft">African Genius Accelerator</span>
              </div>
            </div>
            <p className="max-w-sm text-primary-soft">
              Helping young people across Africa discover and access educational, professional, and personal development opportunities.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 lg:col-span-4">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="inline-flex min-h-12 items-center text-sm font-semibold text-primary-soft hover:text-accent-gold">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end">
            <span className="text-sm font-semibold text-primary-soft">Connect with us</span>
            <ul className="flex items-center gap-3">
              {social.map(([name, url]) => {
                const Icon = socialIcons[name] ?? Share2;
                return (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`AGA on ${name}`} className={iconBtn}>
                      <Icon size={20} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={site.whatsappChannelUrl || "/opportunity-desk"}
                  {...(site.whatsappChannelUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label="AGA WhatsApp channel"
                  className={iconBtn}
                >
                  <MessageCircle size={20} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-primary-muted pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-primary-soft">© {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {[["/privacy", "Privacy Policy"], ["/terms", "Terms of Use"], ["/cookies", "Cookie notice"]].map(([h, l]) => (
              <Link key={h} href={h} className="inline-flex min-h-12 items-center text-xs font-semibold text-primary-soft hover:text-white">{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
