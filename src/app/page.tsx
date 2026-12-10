import Link from "next/link";
import { site } from "@/config/site";
import { initiatives } from "@/content/initiatives";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { formatDate, PhotoSlot, Wrap } from "@/components/ui";
import WhatsAppCta from "@/components/WhatsAppCta";
import QrCode from "@/components/QrCode";

const h2 = "m-0 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[40px]";

const help = [
  ["Access", "Opening doors to opportunities that are hard to find or reach."],
  ["Information", "Clear, trusted guidance on what exists and how to apply."],
  ["Exposure", "Connecting young people to networks, mentors and ideas."],
  ["Guidance", "Support to turn potential into a plan and a next step."],
];

// Only confirmed initiatives are listed (currently the Opportunity Desk).
const initiativeCards: { name: string; line: string; href: string }[] = initiatives.map((i) => ({
  name: i.name,
  line: "Scholarships, fellowships and internships, shared first on WhatsApp.",
  href: `/initiatives/${i.slug}`,
}));

const articles = [
  ...news.map((p) => ({ href: `/news/${p.slug}`, title: p.title, meta: formatDate(p.date) })),
  ...resources.map((r) => ({ href: `/resources/${r.slug}`, title: r.title, meta: "Guide" })),
].slice(0, 3);

export default function Home() {
  return (
    <>
      {/* Hero: centred text block */}
      <section className="box-border flex min-h-[calc(100svh-64px)] items-center justify-center overflow-hidden px-6 py-20 xl:min-h-[calc(100svh-72px)]">
        <div className="flex w-full flex-col items-center text-center">
          <h1 className="m-0 max-w-[900px] font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] md:text-[56px]">
            <span className="block"><span className="hl">Accelerating Potential.</span></span>
            <span className="block">Expanding Access.</span>
            <span className="block">Enabling Impact.</span>
          </h1>
          <p style={{ "--d": "0.15s" } as React.CSSProperties} className="hero-rise m-0 mt-7 max-w-[560px] text-[17px] leading-[1.6] text-grey md:text-lg">
            Creating pathways for individuals and communities to access opportunities, develop their potential and contribute meaningfully to society.
          </p>
          <div style={{ "--d": "0.3s" } as React.CSSProperties} className="hero-rise mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <WhatsAppCta location="home-hero" variant="solid" arrow className="!px-7" />
            <Link href="/initiatives" className="box-border flex h-[52px] items-center justify-center rounded-full border border-ink px-7 text-[15px] font-semibold">
              Explore our initiatives
            </Link>
          </div>
          <p style={{ "--d": "0.45s" } as React.CSSProperties} className="hero-rise m-0 mt-8 max-w-[520px] font-display text-[15px] leading-[1.5]">
            Potential should not be limited by a lack of access, information, exposure or guidance.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="border-t border-hair">
        <Wrap className="grid gap-5 py-12 md:py-24 lg:grid-cols-3 lg:gap-12">
          <h2 className="m-0 font-display text-sm font-semibold uppercase tracking-[0.08em] text-grey md:text-[15px]">About AGA</h2>
          <div className="flex flex-col gap-5 md:gap-7 lg:col-span-2">
            <p className="m-0 font-display text-[22px] font-medium leading-[1.3] tracking-[-0.02em] md:text-[34px] md:leading-[1.25]">
              African Genius Accelerator is a pan-African organisation helping young people discover and reach educational, professional and personal development opportunities.
            </p>
            <Link href="/about" className="self-start border-b border-ink pb-0.5 text-[15px] font-semibold">Read our story →</Link>
          </div>
        </Wrap>
      </section>

      {/* How AGA helps */}
      <section className="bg-soft">
        <Wrap className="flex flex-col gap-7 py-12 md:gap-14 md:py-24">
          <h2 className={`${h2} max-w-[640px]`}>How AGA helps</h2>
          <div className="flex flex-col border-t border-ink md:grid md:grid-cols-4">
            {help.map(([t, d], i) => (
              <div
                key={t}
                className={`flex flex-col border-b border-hair py-5 last:border-b-0 md:gap-3 md:border-b-0 md:pb-0 md:pt-7 ${i < 3 ? "md:pr-6" : ""}`}
              >
                <div className="font-display text-lg font-semibold md:text-xl">{t}</div>
                <p className="m-0 mt-2 text-[15px] leading-[1.6] text-grey md:mt-0 md:text-base">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Initiatives */}
      <section>
        <Wrap className="flex flex-col gap-6 py-12 md:gap-12 md:py-24">
          <h2 className={h2}>Our initiatives</h2>
          <div className="grid gap-6 md:grid-cols-3 md:gap-5">
            {initiativeCards.map((c, i) => {
              const cls = `box-border flex min-h-[200px] flex-col justify-between gap-6 rounded-xl p-6 md:min-h-[280px] md:gap-0 md:p-8 ${
                i === 0 ? "bg-ink text-white" : "border border-ink"
              }`;
              const body = (
                <>
                  <span className="font-display text-[22px] font-semibold md:text-2xl">{c.name}</span>
                  <span className={`text-[15px] leading-[1.55] md:text-base ${i === 0 ? "text-warm" : "text-grey"}`}>{c.line} →</span>
                </>
              );
              return <Link key={c.href} href={c.href} className={cls}>{body}</Link>;
            })}
          </div>
        </Wrap>
      </section>

      {/* Opportunity Desk */}
      <section className="bg-ink text-white">
        <Wrap className="grid gap-6 py-12 md:py-24 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="flex flex-col gap-6">
            <h2 className={h2}><span className="hl">Opportunity Desk</span></h2>
            <p className="m-0 max-w-[520px] text-base leading-[1.6] text-warm md:text-lg">
              Scholarships, fellowships, internships and grants, posted first on our WhatsApp channel. A full searchable Desk is coming soon.
            </p>
            <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
              <WhatsAppCta location="home-desk" variant="light" label="Join the channel →" />
              <Link href="/newsletter" className="flex h-[52px] items-center justify-center rounded-full border border-white px-6 text-[15px] font-semibold">
                Get the newsletter
              </Link>
            </div>
          </div>
          {site.whatsappChannelUrl ? (
            <div className="hidden justify-self-center lg:block"><QrCode value={site.whatsappChannelUrl} /></div>
          ) : (
            <div
              role="img"
              aria-label="QR code appears here once the channel link is set"
              className="hidden h-[200px] w-[200px] items-center justify-center justify-self-center rounded-xl bg-white text-center text-xs uppercase tracking-[0.12em] text-grey lg:flex"
            >
              QR code
            </div>
          )}
        </Wrap>
      </section>

      {/* News & Resources */}
      <section>
        <Wrap className="flex flex-col gap-6 py-12 md:gap-12 md:py-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4 md:gap-6">
            <h2 className={h2}>News &amp; Resources</h2>
            <Link href="/news" className="whitespace-nowrap border-b border-ink pb-0.5 text-sm font-semibold md:text-[15px]">View all →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
            {articles.map((a, i) => (
              <Link key={a.href} href={a.href} className={`flex flex-col gap-3 md:gap-4 ${i === 2 ? "max-md:hidden" : ""}`}>
                <PhotoSlot label="Image" tone="light" className="aspect-video w-full items-center justify-center md:aspect-[4/3]" />
                <div className="font-display text-lg font-semibold leading-[1.3] md:text-xl">{a.title}</div>
                <div className="text-sm text-grey">{a.meta}</div>
              </Link>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Partner */}
      <section className="bg-soft">
        <Wrap className="grid gap-5 py-12 md:gap-12 md:py-24 lg:grid-cols-2 lg:items-center">
          <h2 className={h2}>Partner with us</h2>
          <div className="flex flex-col gap-5 md:gap-6">
            <p className="m-0 text-base leading-[1.6] text-grey md:text-lg">
              We work with institutions, funders and organisations that want to widen access to opportunity for young Africans.
            </p>
            <Link href="/partnerships" className="flex h-[52px] items-center justify-center rounded-full bg-ink px-6 text-[15px] font-semibold text-white md:self-start">
              Explore partnerships →
            </Link>
          </div>
        </Wrap>
      </section>
    </>
  );
}
