import Link from "next/link";
import type { ReactNode } from "react";

/** Page-width container used by every section (design: 1440px max, 64px side padding). */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 md:px-16 ${className}`}>{children}</div>;
}

/** Small uppercase label above a heading, in clay red. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`text-[13px] font-semibold uppercase tracking-[0.1em] text-accent-ink ${className}`}>{children}</span>;
}

type BtnVariant = "primary" | "outline" | "dark" | "outline-light";
const btn: Record<BtnVariant, string> = {
  primary: "border border-accent bg-accent text-white",
  dark: "border border-ink bg-ink text-page",
  outline: "border border-ink bg-transparent text-ink",
  "outline-light": "border border-page bg-transparent text-page",
};
export const btnClass = (v: BtnVariant = "primary") =>
  `box-border inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold md:h-14 md:px-7 md:text-base ${btn[v]}`;

export function ButtonLink({ href, variant = "primary", children }: { href: string; variant?: BtnVariant; children: ReactNode }) {
  return <Link href={href} className={btnClass(variant)}>{children}</Link>;
}

/** Top of a page: eyebrow, big headline, lead paragraph, optional buttons. */
export function PageHeader({
  title,
  intro,
  eyebrow,
  children,
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <section>
      <Wrap className="flex flex-col gap-5 py-14 md:gap-6 md:py-28">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="m-0 max-w-[900px] text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] md:text-[64px]">{title}</h1>
        {intro && <p className="m-0 max-w-[680px] text-[17px] leading-[1.6] text-grey md:text-xl">{intro}</p>}
        {children && <div className="flex flex-wrap gap-3">{children}</div>}
      </Wrap>
    </section>
  );
}

/** Header for an article or guide: back link, small meta line, headline. */
export function ArticleHeader({
  back,
  meta,
  title,
  intro,
}: {
  back: { href: string; label: string };
  meta: string;
  title: string;
  intro?: string;
}) {
  return (
    <section>
      <Wrap className="flex flex-col gap-4 py-12 md:gap-[18px] md:py-[88px]">
        <Link href={back.href} className="self-start text-[15px] font-semibold text-accent-ink">← {back.label}</Link>
        <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-grey">{meta}</span>
        <h1 className="m-0 max-w-[900px] text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] md:text-[56px]">{title}</h1>
        {intro && <p className="m-0 max-w-[680px] text-[17px] leading-[1.6] text-grey md:text-xl">{intro}</p>}
      </Wrap>
    </section>
  );
}

type Tone = "page" | "panel" | "dark";
const tones: Record<Tone, string> = { page: "", panel: "bg-soft", dark: "bg-ink text-white" };

export function Section({
  children,
  title,
  tone = "page",
  className = "",
  flush = false,
}: {
  children: ReactNode;
  title?: string;
  tone?: Tone;
  className?: string;
  /** Pull up under a header (no top padding), as the design does for the first block after a hero. */
  flush?: boolean;
}) {
  return (
    <section className={`${tones[tone]} ${className}`}>
      <Wrap className={`flex flex-col gap-6 md:gap-10 ${flush ? "pb-14 md:pb-24" : "py-14 md:py-24"}`}>
        {title && <h2 className="m-0 text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-4xl">{title}</h2>}
        {children}
      </Wrap>
    </section>
  );
}

/** White card with a short clay bar on top. */
export function Tile({ title, children, small = false }: { title: string; children?: ReactNode; small?: boolean }) {
  return (
    <div className="box-border flex flex-col gap-3 rounded-2xl bg-white p-6 text-ink md:p-7">
      <span aria-hidden="true" className="h-1 w-7 rounded-sm bg-accent" />
      <h3 className={`m-0 font-display font-semibold ${small ? "text-lg leading-[1.3]" : "text-xl leading-[1.25] md:text-[21px]"}`}>{title}</h3>
      {children && <p className="m-0 text-base leading-[1.6] text-grey">{children}</p>}
    </div>
  );
}

/** Grey panel card (Vision / Mission). */
export function Panel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="box-border flex flex-col gap-3 rounded-2xl bg-soft p-6 md:p-7">
      <Eyebrow>{label}</Eyebrow>
      <p className="m-0 max-w-[680px] text-[17px] leading-[1.6] md:text-[19px]">{children}</p>
    </div>
  );
}

export function NumberBadge({ n }: { n: number }) {
  return (
    <span className="flex size-9 flex-none items-center justify-center rounded-full bg-accent text-sm font-bold text-white">{n}</span>
  );
}

/** Numbered list with hairlines between rows. */
export function NumberList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="m-0 max-w-[760px] list-none border-b border-hair p-0">
      {items.map((t, i) => (
        <li key={i} className="flex items-center gap-3.5 border-t border-hair py-3.5">
          <NumberBadge n={i + 1} />
          <span className="text-base leading-[1.55] md:text-[17px]">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Bulleted list with a clay dot and hairlines between rows. */
export function DotList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 max-w-[760px] list-none border-b border-hair p-0">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3.5 border-t border-hair py-3">
          <span aria-hidden="true" className="mt-2.5 size-2 flex-none rounded-full bg-accent" />
          <span className="text-base leading-[1.55] md:text-[17px]">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Callout with a clay bar on the left. */
export function Note({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="flex max-w-[900px] items-start gap-3.5 rounded-2xl border border-hair bg-white p-5 md:p-6">
      <span aria-hidden="true" className="w-1.5 flex-none self-stretch rounded-sm bg-accent" />
      <div className="flex flex-col gap-2">
        {label && <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-accent-ink">{label}</span>}
        <p className="m-0 max-w-[820px] text-base leading-[1.6]">{children}</p>
      </div>
    </div>
  );
}

/** White card that holds a form, on a grey panel section. */
export function FormCard({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[760px]">
      <div className="box-border rounded-2xl bg-white p-6 text-ink md:p-12">{children}</div>
    </div>
  );
}

/** Body text for articles and guides. */
export function Article({ children }: { children: ReactNode }) {
  return (
    <section>
      <Wrap className="pb-14 md:pb-24">
        <div className="flex max-w-[760px] flex-col gap-8 md:gap-9">{children}</div>
      </Wrap>
    </section>
  );
}

/** Long-form text for legal pages. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <section>
      <Wrap className="pb-16 md:pb-28">
        <div className="prose-aga max-w-[820px]">{children}</div>
      </Wrap>
    </section>
  );
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * Picture slot, as drawn in the design: a quiet block with a small uppercase caption.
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
  const colours = tone === "dark" ? "bg-chip text-warm" : "bg-soft text-grey";
  return (
    <div
      role="img"
      aria-label={label}
      className={`box-border flex items-center justify-center rounded-xl text-[11px] uppercase tracking-[0.12em] md:text-xs ${colours} ${className}`}
    >
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
