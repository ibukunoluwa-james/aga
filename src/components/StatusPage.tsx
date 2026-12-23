import type { ReactNode } from "react";
import Link from "next/link";
import { nav } from "@/config/site";
import { Eyebrow, Wrap } from "@/components/ui";

/** Full-height message page for 404s and errors, in the site's type scale. */
export default function StatusPage({
  code,
  eyebrow,
  title,
  intro,
  children,
}: {
  code: string;
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <Wrap className="grid min-h-[calc(100svh-64px)] content-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20 xl:min-h-[calc(100svh-72px)]">
      <div className="flex flex-col gap-6">
        <span aria-hidden="true" className="font-display text-[clamp(112px,22vw,280px)] font-bold leading-[0.85] tracking-[-0.06em] text-accent">
          {code}
        </span>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="m-0 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-[56px]">{title}</h1>
        <p className="m-0 max-w-[520px] text-[17px] leading-[1.55] text-grey md:text-xl">{intro}</p>
        <div className="flex flex-wrap gap-3 pt-2">{children}</div>
      </div>
      <nav aria-label="Popular pages" className="border-t border-hair pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
        <p className="m-0 mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-mute">Try one of these</p>
        <ul className="m-0 flex list-none flex-col p-0">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-hair">
              <Link href={n.href} className="group flex items-center justify-between py-4 font-display text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-accent-ink">
                {n.label}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Wrap>
  );
}
