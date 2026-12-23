import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { initiatives } from "@/content/initiatives";
import { mission, vision } from "@/content/about";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { ArticleCard, Arrow, btnClass, Eyebrow, formatDate, TextLink, Wrap } from "@/components/ui";
import { PostPreview } from "@/components/Art";
import { guideCover, postCover } from "@/lib/covers";
import WhatsAppCta from "@/components/WhatsAppCta";
import HowItHelps from "@/components/HowItHelps";
import InitiativeList from "@/components/InitiativeCard";
import QrCode from "@/components/QrCode";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const h2 = "m-0 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-balance md:text-[40px]";

// The first initiative leads the initiatives section; any others follow as cards.
const [lead, ...moreInitiatives] = initiatives;

// What the Desk shares, named under the hero so visitors see straight away what they will find.
const shared = ["Scholarships", "Fellowships", "Internships", "Grants", "Training", "Conferences", "Volunteering"];

// Newest news first, then guides; three cards in all.
const articles = [
  ...[...news]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({ href: `/news/${p.slug}`, title: p.title, kicker: `${p.category} · ${formatDate(p.date)}`, cover: postCover(p) })),
  ...resources.map((r) => ({ href: `/resources/${r.slug}`, title: r.title, kicker: "Guide", cover: guideCover(r) })),
].slice(0, 3);

export default function Home() {
  return (
    <>
      {/* Hero: centred text block, with what the Desk shares along the bottom */}
      <section className="box-border flex min-h-[calc(100svh-64px)] flex-col items-center overflow-hidden px-6 pt-20 pb-7 md:pb-9 xl:min-h-[calc(100svh-72px)]">
        <div className="flex w-full flex-1 flex-col items-center justify-center text-center">
          <h1 className="m-0 max-w-[900px] font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] md:text-[56px]">
            <span className="block"><span className="hl">Accelerating Potential.</span></span>
            <span className="block">Expanding Access.</span>
            <span className="block">Enabling Impact.</span>
          </h1>
          <p style={{ "--d": "0.15s" } as React.CSSProperties} className="hero-rise m-0 mt-7 max-w-[560px] text-pretty text-[17px] leading-[1.6] text-grey md:text-lg">
            Creating pathways for individuals and communities to access opportunities, develop their potential and contribute meaningfully to society.
          </p>
          <div style={{ "--d": "0.3s" } as React.CSSProperties} className="hero-rise mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <WhatsAppCta location="home-hero" variant="solid" arrow />
            <Link href="/initiatives" className={btnClass("outline")}>
              Explore our initiatives
            </Link>
          </div>
          <p style={{ "--d": "0.45s" } as React.CSSProperties} className="hero-rise m-0 mt-8 max-w-[520px] text-balance font-display text-[15px] leading-[1.5]">
            Potential should not be limited by a lack of access, information, exposure or guidance.
          </p>
        </div>
        <div
          style={{ "--d": "0.6s" } as React.CSSProperties}
          className="hero-rise mt-10 flex w-full md:mt-14 max-w-[1120px] flex-col items-center gap-3 border-t border-hair pt-6 md:flex-row md:justify-center md:gap-6"
        >
          <span id="hero-shared" className="flex-none"><Eyebrow>On the Opportunity Desk</Eyebrow></span>
          <ul aria-labelledby="hero-shared" className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-1.5 p-0 md:gap-x-6">
            {/* Phones show six, so the list sits on two even rows. */}
            {shared.map((t, i) => (
              <li key={t} className={`flex items-center gap-2 text-[13px] font-medium text-grey md:text-sm ${i === shared.length - 1 ? "max-md:hidden" : ""}`}>
                <span aria-hidden="true" className="size-1 rounded-full bg-stone" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="border-t border-hair">
        <Wrap className="reveal grid gap-5 py-12 md:py-24 lg:grid-cols-3 lg:gap-12">
          <h2 className="m-0 font-display text-sm font-semibold uppercase tracking-[0.08em] text-grey md:text-[15px]">About AGA</h2>
          <div className="flex flex-col gap-8 md:gap-10 lg:col-span-2">
            <p className="m-0 text-pretty font-display text-[22px] font-medium leading-[1.3] tracking-[-0.02em] md:text-[34px] md:leading-[1.25]">
              African Genius Accelerator is a pan-African organisation helping young people discover and reach educational, professional and personal development opportunities.
            </p>
            <dl className="m-0 grid gap-6 md:grid-cols-2 md:gap-10">
              {[
                ["Vision", vision],
                ["Mission", mission],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-2.5 border-t border-hair pt-5">
                  <dt><Eyebrow>{k}</Eyebrow></dt>
                  <dd className="m-0 text-pretty text-base leading-[1.6] text-grey md:text-[17px]">{v}</dd>
                </div>
              ))}
            </dl>
            <TextLink href="/about">Read our story</TextLink>
          </div>
        </Wrap>
      </section>

      {/* How AGA helps: pinned dial that advances as you scroll */}
      <HowItHelps skipTo="our-initiatives" />

      {/* Our initiatives: the Opportunity Desk leads, with how to join and what a post looks like */}
      <section id="our-initiatives" className="scroll-mt-16 bg-ink text-white xl:scroll-mt-[72px]">
        <Wrap className="flex flex-col gap-10 py-14 md:gap-14 md:py-24">
          <div className="reveal flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={h2}>Our initiatives</h2>
            <TextLink href="/initiatives" tone="dark" className="text-sm md:text-[15px]">All initiatives</TextLink>
          </div>
          <div className="reveal grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="flex flex-col gap-6">
              <Eyebrow className="!text-warm">Initiative 01</Eyebrow>
              <h3 className="m-0 font-display text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[48px]">
                <span className="hl">{lead.name}</span>
              </h3>
              <p className="m-0 max-w-[540px] text-pretty text-base leading-[1.6] text-warm md:text-lg">{lead.summary}</p>
              <ul className="m-0 grid max-w-[560px] list-none gap-x-8 p-0 sm:grid-cols-2">
                {lead.activities.map((t) => (
                  <li key={t} className="flex items-start gap-3 border-t border-footline py-3 text-[15px] leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 size-1.5 flex-none rounded-full bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="m-0 max-w-[540px] text-[15px] leading-[1.6] text-warm">
                New opportunities are posted first on our WhatsApp channel.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <WhatsAppCta location="home-desk" variant="light" label="Join the channel" arrow />
                <Link href={lead.href ?? `/initiatives/${lead.slug}`} className={btnClass("outline-light")}>
                  How the Desk works
                </Link>
              </div>
            </div>
            {site.whatsappChannelUrl ? (
              <div className="hidden justify-self-center lg:block"><QrCode value={site.whatsappChannelUrl} /></div>
            ) : (
              <PostPreview />
            )}
          </div>
          {moreInitiatives.length > 0 && <InitiativeList items={moreInitiatives} start={2} raised />}
        </Wrap>
      </section>

      {/* News & Resources */}
      <section>
        <Wrap className="flex flex-col gap-6 py-12 md:gap-12 md:py-24">
          <div className="reveal flex flex-wrap items-baseline justify-between gap-4 md:gap-6">
            <h2 className={h2}>News &amp; Resources</h2>
            <TextLink href="/news" className="text-sm md:text-[15px]">View all</TextLink>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-6">
            {articles.map((a, i) => (
              <ArticleCard key={a.href} href={a.href} cover={a.cover} kicker={a.kicker} title={a.title} index={i} className={i === 2 ? "max-md:hidden" : ""} />
            ))}
          </div>
        </Wrap>
      </section>

      {/* Partner: full clay block with an oversized headline */}
      <section className="bg-accent text-white">
        <div className="reveal mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-[72px] md:gap-8 md:px-20 md:py-32">
          <span className="text-xs font-semibold uppercase tracking-[0.1em] md:text-[13px]">Partnerships</span>
          <h2 className="m-0 max-w-[900px] whitespace-nowrap font-display text-[42px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[72px] lg:text-[112px] lg:leading-none">
            Partner with us
          </h2>
          <p className="m-0 max-w-[620px] text-pretty text-[17px] leading-[1.55] md:text-[22px]">
            We work with institutions, funders and organisations that want to widen access to opportunity for young Africans.
          </p>
          <div className="flex">
            <Link href="/partnerships" className={btnClass("dark")}>
              Explore partnerships <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact: closing call to action, on a soft tint so clay → soft → ink reads as three steps */}
      <section className="bg-soft">
        <Wrap className="reveal grid gap-8 py-14 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-4">
            <Eyebrow>Contact</Eyebrow>
            <h2 className={`${h2} max-w-[640px]`}>Have a question, an idea or feedback?</h2>
            <p className="m-0 max-w-[560px] text-pretty text-[17px] leading-[1.6] text-grey">
              Write to us and the team will reply by email.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <Link href="/contact" className={btnClass("dark")}>
              Get in touch <Arrow />
            </Link>
          </div>
        </Wrap>
      </section>
    </>
  );
}
