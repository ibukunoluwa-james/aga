import Link from "next/link";
import type { ReactNode } from "react";

export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <section className="relative overflow-hidden bg-indigo text-white">
      <PathMotif />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-gold">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl font-extrabold text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-white/85">{intro}</p>}
      </div>
    </section>
  );
}

/** Ascending-path motif (brief §7): decorative rising steps. */
export function PathMotif() {
  return (
    <svg aria-hidden="true" className="absolute inset-y-0 right-0 h-full w-2/3 opacity-20" viewBox="0 0 400 200" preserveAspectRatio="xMaxYMax slice">
      <path d="M0 200 L120 200 L120 150 L220 150 L220 100 L320 100 L320 50 L400 50 L400 200 Z" fill="#f2a900" />
      <path d="M-20 190 Q200 160 420 20" stroke="#f2a900" strokeWidth="3" fill="none" />
    </svg>
  );
}

export function Section({ children, title, className = "" }: { children: ReactNode; title?: string; className?: string }) {
  return (
    <section className={`mx-auto max-w-6xl px-4 py-12 ${className}`}>
      {title && <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{title}</h2>}
      {children}
    </section>
  );
}

export function Card({ children, href, bar = "bg-gold" }: { children: ReactNode; href?: string; bar?: string }) {
  const inner = (
    <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-md">
      <span className={`absolute inset-x-0 top-0 h-1.5 ${bar}`} aria-hidden="true" />
      {children}
    </div>
  );
  return href ? <Link href={href} className="block h-full">{inner}</Link> : inner;
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose-aga mx-auto max-w-3xl px-4 py-12">{children}</div>;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * Stand-in for photography until real images are supplied (brief: real, warm-toned
 * photos of young Africans). Replace with next/image when assets exist.
 */
export function PhotoPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-end overflow-hidden bg-gradient-to-br from-accent-gold-soft via-surface-warm to-teal-soft ${className}`}
    >
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M-10 280 Q130 220 210 150 T410 20" stroke="#F2A900" strokeWidth="3" strokeDasharray="8 8" />
        <path d="M30 300 Q170 240 250 170 T410 60" stroke="#1F8A8A" strokeWidth="2" />
        <path d="M90 310 Q220 260 300 200 T410 110" stroke="#C8553D" strokeWidth="1.5" />
      </svg>
      <span className="relative m-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-semibold text-on-surface-muted">Photo placeholder</span>
    </div>
  );
}
