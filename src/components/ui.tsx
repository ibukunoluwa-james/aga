import Link from "next/link";
import type { ReactNode } from "react";

/** Page-width container used by every section (design: 1440px max, 64px side padding). */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 md:px-16 ${className}`}>{children}</div>;
}

export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <section className="border-b border-hair">
      <Wrap className="flex flex-col gap-5 py-12 md:py-16">
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.08em] text-grey">{eyebrow}</p>}
        <h1 className="m-0 max-w-4xl text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[56px] md:leading-[1.08]">{title}</h1>
        {intro && <p className="m-0 max-w-2xl text-[17px] leading-[1.6] text-grey md:text-lg">{intro}</p>}
      </Wrap>
    </section>
  );
}

export function Section({ children, title, className = "" }: { children: ReactNode; title?: string; className?: string }) {
  return (
    <section className={className}>
      <Wrap className="py-12 md:py-20">
        {title && <h2 className="m-0 mb-8 text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] md:mb-10 md:text-[40px]">{title}</h2>}
        {children}
      </Wrap>
    </section>
  );
}

export function Card({ children, href }: { children: ReactNode; href?: string }) {
  const inner = <div className="h-full rounded-xl border border-ink p-6 md:p-8">{children}</div>;
  return href ? <Link href={href} className="block h-full">{inner}</Link> : inner;
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose-aga mx-auto max-w-3xl px-5 py-12 md:py-16">{children}</div>;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * Picture slot, as drawn in the design: a dark block with a small uppercase caption.
 * Replace with next/image once real photography is supplied.
 */
export function PhotoSlot({
  label,
  tone = "dark",
  className = "",
}: {
  label: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const colours = tone === "dark" ? "bg-ink text-warm" : "bg-soft text-grey";
  return (
    <div
      role="img"
      aria-label={label}
      className={`box-border flex rounded-xl text-[11px] uppercase tracking-[0.12em] md:text-xs ${colours} ${className}`}
    >
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
