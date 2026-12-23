import Link from "next/link";
import type { ReactNode } from "react";
import { Cover, DialMark } from "@/components/Art";
import type { CoverSpec } from "@/lib/covers";

/** Page-width container used by every section (design: 1440px max, 64px side padding). */
export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 md:px-16 ${className}`}>{children}</div>;
}

/** Small uppercase label above a heading, in clay red. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`text-[13px] font-semibold uppercase tracking-[0.1em] text-accent-ink ${className}`}>{children}</span>;
}

export type BtnVariant = "primary" | "outline" | "dark" | "outline-light";
const btn: Record<BtnVariant, string> = {
  primary: "border border-accent bg-accent text-white hover:border-accent-ink hover:bg-accent-ink",
  dark: "border border-ink bg-ink text-page hover:border-ink-soft hover:bg-ink-soft",
  outline: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-page",
  "outline-light": "border border-page bg-transparent text-page hover:bg-page hover:text-ink",
};
/** Pill button. Every variant darkens or fills on hover and presses in on tap. */
export const btnClass = (v: BtnVariant = "primary", size: "md" | "sm" = "md") =>
  `group/btn box-border inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-[background-color,border-color,color,scale] duration-200 ease-out active:scale-[0.97] ${
    size === "md" ? "h-[52px] px-6 text-[15px] md:h-14 md:px-7 md:text-base" : "h-11 px-[18px] text-sm"
  } ${btn[v]}`;

/** Trailing arrow that nudges forward when its button or card is hovered. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-block transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover/btn:translate-x-1 ${className}`}>
      →
    </span>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  children,
}: {
  href: string;
  variant?: BtnVariant;
  arrow?: boolean;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={btnClass(variant)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

/** Underlined text link ("Read our story →"); the underline turns clay on hover. On ink, use tone="dark".
 *  An invisible margin around it gives a tap area of about 44px without moving the underline. */
export function TextLink({ href, children, className = "", tone = "light" }: { href: string; children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  const hover = tone === "dark" ? "hover:border-clay-soft hover:text-clay-soft" : "hover:border-accent hover:text-accent-ink";
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center gap-1.5 self-start border-b border-current pb-0.5 text-[15px] font-semibold transition-colors duration-200 after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] ${hover} ${className}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}

/** Top of a page: eyebrow, big headline, lead paragraph, optional buttons. */
export function PageHeader({
  title,
  intro,
  eyebrow,
  children,
  tone = "page",
}: {
  title: string;
  intro?: string;
  eyebrow?: string;
  children?: ReactNode;
  /** "clay" paints the header in the accent, as the Partnerships page does. */
  tone?: "page" | "clay";
}) {
  const clay = tone === "clay";
  return (
    <section className={`relative overflow-hidden ${clay ? "bg-accent text-white" : ""}`}>
      <DialMark progress={progressFor(title)} tone={tone} />
      <Wrap className="relative flex flex-col gap-5 py-14 md:gap-6 md:py-28">
        {eyebrow && <Eyebrow className={`hero-rise ${clay ? "!text-white" : ""}`}>{eyebrow}</Eyebrow>}
        <h1 className="m-0 max-w-[820px] text-balance text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] md:text-[64px]">{title}</h1>
        {intro && (
          <p style={{ "--d": "0.12s" } as React.CSSProperties} className={`hero-rise m-0 max-w-[640px] text-pretty text-[17px] leading-[1.6] md:text-xl ${clay ? "text-white" : "text-grey"}`}>
            {intro}
          </p>
        )}
        {children && (
          <div style={{ "--d": "0.24s" } as React.CSSProperties} className="hero-rise flex flex-wrap gap-3">
            {children}
          </div>
        )}
      </Wrap>
    </section>
  );
}

/** Each page header's dial sits at its own step, picked from the title so it stays put between visits. */
function progressFor(title: string) {
  let h = 0;
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return ((h % 5) + 1) / 6;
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

type Tone = "page" | "panel" | "dark" | "clay";
const tones: Record<Tone, string> = { page: "", panel: "bg-soft", dark: "bg-ink text-white", clay: "bg-accent text-white" };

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
      <Wrap className={`reveal flex flex-col gap-6 md:gap-10 ${flush ? "pb-14 md:pb-24" : "py-14 md:py-24"}`}>
        {title && <h2 className="m-0 text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-4xl">{title}</h2>}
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
export function DotList({ items, tone = "page" }: { items: string[]; tone?: "page" | "clay" }) {
  const clay = tone === "clay";
  const rule = clay ? "border-white/35" : "border-hair";
  return (
    <ul className={`m-0 max-w-[760px] list-none border-b p-0 ${rule}`}>
      {items.map((t) => (
        <li key={t} className={`flex items-start gap-3.5 border-t py-3 ${rule}`}>
          <span aria-hidden="true" className={`mt-2.5 size-2 flex-none rounded-full ${clay ? "bg-ink" : "bg-accent"}`} />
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
      <div className="box-border rounded-2xl bg-white p-6 text-ink shadow-[0_1px_0_rgba(21,20,18,0.04),0_24px_48px_-32px_rgba(21,20,18,0.25)] md:p-12">{children}</div>
    </div>
  );
}

/** Form page body: guidance on the left, the form on the right; stacked on phones with the guidance first. */
export function FormLayout({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-16">
      <div className="flex flex-col gap-8 lg:sticky lg:top-28">{aside}</div>
      {children}
    </div>
  );
}

/** A labelled block in a form page's aside. */
export function AsideBlock({ label, children, tone = "page" }: { label: string; children: ReactNode; tone?: "page" | "clay" }) {
  return (
    <div className="flex flex-col gap-3.5">
      <Eyebrow className={tone === "clay" ? "!text-white" : ""}>{label}</Eyebrow>
      {children}
    </div>
  );
}

/** "Looking for X? Go here" link used to route people before they write. */
export function RouteLink({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  return (
    <Link href={href} className="group flex items-start justify-between gap-4 border-t border-warm py-4 transition-colors duration-200 hover:border-ink">
      <span className="flex flex-col gap-1">
        <span className="font-display text-lg font-semibold leading-[1.3] tracking-[-0.01em] transition-colors group-hover:text-accent-ink">{title}</span>
        <span className="text-[15px] leading-[1.5] text-grey">{children}</span>
      </span>
      <Arrow className="mt-1 text-lg" />
    </Link>
  );
}

/** News or guide card with a drawn cover. The whole card is the link; hover turns the dial and underlines the title. */
export function ArticleCard({
  href,
  cover,
  kicker,
  title,
  text,
  index = 0,
  className = "",
}: {
  href: string;
  cover: CoverSpec;
  kicker: string;
  title: string;
  text?: string;
  index?: number;
  className?: string;
}) {
  return (
    <Link href={href} className={`reveal group flex flex-col gap-3.5 rounded-[14px] outline-offset-[6px] ${className}`} style={{ "--i": index } as React.CSSProperties}>
      <Cover {...cover} className="aspect-[16/9] w-full rounded-[14px] md:aspect-[4/3]" />
      <span className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-accent-ink">{kicker}</span>
      <span className="font-display text-xl font-semibold leading-[1.3] decoration-accent decoration-2 underline-offset-[5px] group-hover:underline">{title}</span>
      {text && <span className="text-[15px] leading-[1.55] text-grey">{text}</span>}
    </Link>
  );
}


/** Body text for articles and guides. */
export function Article({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <section>
      <Wrap className="grid gap-12 pb-14 md:pb-24 lg:grid-cols-[minmax(0,760px)_minmax(260px,340px)] lg:justify-between lg:gap-16">
        <div className="flex min-w-0 flex-col gap-8 md:gap-9">{children}</div>
        {aside && <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">{aside}</aside>}
      </Wrap>
    </section>
  );
}

/** Dark aside card on articles: the one action we want readers to take next. */
export function JoinCard({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white md:p-7">
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-clay-soft">Opportunity Desk</span>
      <p className="m-0 text-balance font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.02em]">Get new opportunities as soon as they are posted.</p>
      <p className="m-0 text-[15px] leading-[1.55] text-warm">Scholarships, fellowships and internships, with a link to the official page every time.</p>
      <div className="flex flex-col gap-2.5 pt-1">{children}</div>
    </div>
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
