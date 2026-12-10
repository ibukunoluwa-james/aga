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

// Design shows three initiative cards: the first filled, the rest outlined.
// [Open] Only the Opportunity Desk is confirmed; the other two are placeholders from the design.
const initiativeCards: { name: string; line: string; href?: string }[] = [
  ...initiatives.map((i) => ({ name: i.name, line: "Scholarships, fellowships and internships, shared first on WhatsApp.", href: `/initiatives/${i.slug}` })),
  { name: "[Initiative name]", line: "[One line on what this initiative does.]" },
  { name: "[Initiative name]", line: "[One line on what this initiative does.]" },
].slice(0, 3);

const articles = [
  ...news.map((p) => ({ href: `/news/${p.slug}`, title: p.title, meta: formatDate(p.date) })),
  ...resources.map((r) => ({ href: `/resources/${r.slug}`, title: r.title, meta: "Guide" })),
].slice(0, 3);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section>
        <Wrap className="flex flex-col items-center gap-6 pb-12 pt-8 md:gap-10 md:pb-[72px] md:pt-14">
          <h1 className="m-0 text-center font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[56px] md:leading-[1.08]">
            <span className="block"><span className="hl">Accelerating Potential.</span></span>
            <span className="block">Expanding Access.</span>
            <span className="block">Enabling Impact.</span>
          </h1>

          <div className="relative w-full">
            <PhotoSlot
              label="Photo: young Africans learning"
              className="aspect-[4/3] w-full items-end justify-center p-5 md:aspect-auto md:h-[380px] md:p-7"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white px-[14px] py-3 shadow-[0_8px_24px_rgba(0,0,0,.14)] md:inset-x-auto md:bottom-7 md:left-7 md:max-w-[280px] md:px-5 md:py-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-ink md:text-xs">Opportunity Desk</div>
              <div className="mt-1 text-[13px] leading-[1.45] md:text-sm">Scholarships, fellowships and internships, shared first on WhatsApp.</div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-12 lg:border-t lg:border-hair lg:pt-8">
            <p className="m-0 text-[17px] leading-[1.6] text-grey lg:text-lg">
              Creating pathways for individuals and communities to access opportunities, develop their potential and contribute meaningfully to society.
            </p>
            <p className="order-3 m-0 border-t border-hair pt-6 font-display text-[17px] leading-[1.5] lg:order-none lg:border-t-0 lg:pt-0">
              Potential should not be limited by a lack of access, information, exposure or guidance.
            </p>
            <div className="order-2 flex flex-col gap-3 lg:order-none">
              <WhatsAppCta location="home-hero" variant="solid" arrow />
              <Link href="/initiatives" className="flex h-[52px] items-center justify-center rounded-full border border-ink px-6 text-[15px] font-semibold">
                Explore our initiatives
              </Link>
            </div>
          </div>
        </Wrap>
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
          <div className="grid gap-6 md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] md:gap-5">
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
              return c.href ? <Link key={i} href={c.href} className={cls}>{body}</Link> : <div key={i} className={cls}>{body}</div>;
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
