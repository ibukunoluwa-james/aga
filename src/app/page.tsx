import Link from "next/link";
import {
  ArrowRight, BookOpen, Compass, GraduationCap, Handshake, Megaphone,
  Navigation, Rocket, TrendingUp, Users, Zap, Clock, type LucideIcon,
} from "lucide-react";
import { news } from "@/content/posts";
import { resources } from "@/content/resources";
import { formatDate, PhotoPlaceholder } from "@/components/ui";
import WhatsAppCta from "@/components/WhatsAppCta";
import { NewsletterForm } from "@/components/Forms";
import { site } from "@/config/site";

const wrap = "mx-auto max-w-7xl px-5 lg:px-8";
const h2 = "font-display text-[26px] font-bold leading-[34px] tracking-tight text-primary lg:text-4xl lg:leading-[44px]";
const lead = "text-base text-on-surface-muted lg:text-lg lg:leading-7";
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

const pillars: { title: string; text: string; icon: LucideIcon; tone: string }[] = [
  { title: "Information and awareness", text: "Verified scholarships, fellowships, and roles delivered clearly and on time.", icon: Megaphone, tone: "bg-accent-gold-soft text-primary" },
  { title: "Access and exposure", text: "Opening doors to global programs, internships, and research pathways.", icon: Compass, tone: "bg-teal-soft text-teal-ink" },
  { title: "Guidance and preparation", text: "Actionable tips to strengthen applications, essays, and interviews.", icon: Navigation, tone: "bg-terracotta-soft text-terracotta-dark" },
  { title: "Capacity development", text: "Skill-building workshops and training for long-term career readiness.", icon: GraduationCap, tone: "bg-primary-soft text-primary" },
  { title: "Networking and connection", text: "Connecting peers, mentors, and institutions across the continent.", icon: Users, tone: "bg-teal-soft text-teal-ink" },
  { title: "Empowerment", text: "Equipping young changemakers to lead impact in their communities.", icon: Rocket, tone: "bg-accent-gold-soft text-primary" },
];

const stats: { label: string; icon: LucideIcon; tone: string }[] = [
  { label: "Opportunities shared", icon: BookOpen, tone: "text-accent-gold" },
  { label: "Young people reached", icon: Users, tone: "text-teal" },
  { label: "Partner institutions", icon: Handshake, tone: "text-terracotta" },
];

// Latest items for the news strip: real content from /content, newest news first, then guides.
const cards = [
  ...news.map((p) => ({ href: `/news/${p.slug}`, tag: p.category, tagTone: "bg-teal-soft text-teal-ink", date: formatDate(p.date), title: p.title })),
  ...resources.map((r) => ({ href: `/resources/${r.slug}`, tag: "Resource guide", tagTone: "bg-terracotta-soft text-terracotta-dark", date: "", title: r.title })),
].slice(0, 3);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background py-12 lg:py-[72px]">
        <svg aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-72 w-72 opacity-20 lg:h-[420px] lg:w-[520px] lg:opacity-25" viewBox="0 0 520 420" fill="none">
          <path d="M20 380 Q180 280 300 180 T500 20" stroke="#F2A900" strokeWidth="2.5" strokeDasharray="8 8" />
          <path d="M80 400 Q230 310 350 210 T520 60" stroke="#1F8A8A" strokeWidth="2" />
          <path d="M140 410 Q280 330 400 240 T520 110" stroke="#C8553D" strokeWidth="1.5" />
        </svg>
        <div className={`${wrap} relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12`}>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-[32px] font-bold leading-10 tracking-tight text-primary text-balance lg:text-5xl lg:leading-[56px]">
                Accelerating Potential. Expanding Access. Enabling Impact.
              </h1>
              <p className={`${lead} max-w-prose text-pretty`}>
                Creating pathways for individuals and communities to access opportunities, develop their potential and contribute meaningfully to society.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <WhatsAppCta location="home-hero" label="Join the Opportunity Desk on WhatsApp" className="px-6" />
              <Link href="/initiatives" className={`inline-flex min-h-12 items-center justify-center rounded-md border-2 border-primary bg-surface px-6 py-3 text-[15px] font-semibold text-primary transition-colors duration-150 hover:bg-primary-soft ${ring}`}>
                Explore our initiatives
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-outline bg-surface shadow-sm">
              <PhotoPlaceholder label="Young African students and professionals collaborating around laptops in a sunlit workspace" className="h-64 w-full lg:h-96" />
            </div>
            <div className="flex items-center gap-2 lg:justify-end" aria-hidden="true">
              <span className="h-1.5 w-8 rounded-full bg-terracotta lg:w-10" />
              <span className="h-1.5 w-12 rounded-full bg-accent-gold lg:w-16" />
              <span className="h-1.5 w-16 rounded-full bg-teal lg:w-24" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission strip */}
      <section className="border-y border-outline bg-surface py-8 lg:py-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 lg:items-center lg:px-8 lg:text-center">
          <div className="flex items-center gap-2 text-terracotta-dark lg:inline-flex">
            <TrendingUp size={20} aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">Our mission</span>
          </div>
          <p className="font-display text-xl font-semibold leading-7 text-primary text-pretty lg:text-2xl lg:leading-8 lg:text-balance">
            Potential should not be limited by a lack of access, information, exposure or guidance.
          </p>
        </div>
      </section>

      {/* Ascending path divider */}
      <div className={`${wrap} bg-background pt-6 lg:pt-10`} aria-hidden="true">
        <svg className="h-6 w-full" viewBox="0 0 1200 24" fill="none" preserveAspectRatio="none">
          <path d="M0 22 L380 15 L760 8 L1200 2" stroke="#E5E2DD" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* How we help */}
      <section className="py-12 lg:py-[72px]">
        <div className={`${wrap} flex flex-col gap-8 lg:gap-10`}>
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className={h2}>How we help</h2>
            <p className={lead}>Six practical pillars connecting young talent across Africa to real-world growth.</p>
          </div>
          <ul className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {pillars.map(({ title, text, icon: Icon, tone }) => (
              <li key={title} className="flex h-full flex-col gap-4 rounded-md border border-outline bg-surface p-6 shadow-sm">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${tone}`}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-lg font-semibold text-primary">{title}</h3>
                  <p className="text-on-surface-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured initiatives */}
      <section className="border-y border-outline bg-surface-warm py-12 lg:py-[72px]">
        <div className={`${wrap} flex flex-col gap-8 lg:gap-10`}>
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className={h2}>Featured initiatives</h2>
            <p className={lead}>Focused programs built to turn ambition into tangible opportunity.</p>
          </div>
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <article className="flex flex-col justify-between gap-8 rounded-lg border-2 border-teal bg-surface p-6 shadow-sm lg:col-span-7 lg:p-8">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-ink">
                  <Zap size={14} aria-hidden="true" />
                  Opportunity Desk
                </span>
                <h3 className="font-display text-2xl font-semibold text-primary">The Opportunity Desk</h3>
                <p className="max-w-prose text-on-surface-muted lg:text-lg lg:leading-7">
                  Scholarships, fellowships, internships, volunteering, research and training opportunities, shared with you first on WhatsApp.
                </p>
              </div>
              <Link href="/opportunity-desk" className={`inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-md bg-teal-dark px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-teal-ink ${ring}`}>
                Join the channel <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </article>
            <article className="flex flex-col justify-center gap-4 rounded-lg border border-dashed border-outline-strong bg-background p-6 lg:col-span-5 lg:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-md bg-surface-warm text-on-surface-muted">
                <Clock size={24} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold text-primary">More initiatives coming soon</h3>
              <p className="text-on-surface-muted">
                We are building new mentorship, fellowship readiness, and community learning programs under AGA.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* What we want to achieve (impact figures are placeholders until real numbers exist) */}
      <section className="py-12 lg:py-[72px]">
        <div className={`${wrap} flex flex-col gap-8 lg:gap-10`}>
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className={h2}>What we want to achieve</h2>
            <p className={lead}>Measuring our reach as we grow. Impact figures and community stories will be updated here.</p>
          </div>
          <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {stats.map(({ label, icon: Icon, tone }) => (
              <li key={label} className="flex items-center justify-between gap-4 rounded-md border border-outline bg-surface p-6 shadow-sm">
                <div className="flex flex-col gap-1">
                  <span className="font-display text-[32px] font-bold leading-10 tabular-nums text-primary lg:text-5xl lg:leading-[56px]" aria-label="Figure to be announced">000</span>
                  <span className="text-on-surface-muted">{label} <span className="text-sm">(placeholder)</span></span>
                </div>
                <Icon size={36} aria-hidden="true" className={tone} />
              </li>
            ))}
          </ul>
          <figure className="flex flex-col gap-3 rounded-lg border border-outline bg-surface-warm p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:p-8">
            <div className="flex max-w-3xl flex-col gap-2">
              <figcaption className="text-xs font-semibold text-terracotta-dark">Community story placeholder</figcaption>
              <blockquote className="font-display text-lg font-semibold text-primary lg:text-xl">
                “Stories from scholars, fellows, and early-career professionals across Africa will be featured here as our community grows.”
              </blockquote>
            </div>
            <span className="shrink-0 text-sm font-semibold text-on-surface-muted">— Future AGA Fellow</span>
          </figure>
        </div>
      </section>

      {/* Latest news and resources */}
      <section className="border-t border-outline bg-surface py-12 lg:py-[72px]">
        <div className={`${wrap} flex flex-col gap-8 lg:gap-10`}>
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className={h2}>Latest news and resources</h2>
            <p className={lead}>Guides, announcements, and insights to help you prepare for your next step.</p>
          </div>
          <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <Link key={c.href} href={c.href} className={`group flex h-full flex-col overflow-hidden rounded-lg border border-outline bg-surface shadow-sm transition-shadow duration-150 hover:shadow-[var(--shadow-card)] ${ring}`}>
                <PhotoPlaceholder label="" className="h-44 w-full lg:h-52" />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${c.tagTone}`}>{c.tag}</span>
                    {c.date && <span className="text-xs font-semibold text-on-surface-muted">{c.date}</span>}
                  </div>
                  <h3 className="font-display text-xl font-semibold leading-7 text-primary group-hover:underline">{c.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership band */}
      <section className="relative overflow-hidden bg-primary py-12 text-white lg:py-[72px]">
        <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 opacity-15" viewBox="0 0 240 240" fill="none">
          <path d="M20 220 L100 140 L160 160 L225 40" stroke="#F2A900" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className={`${wrap} relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8`}>
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="font-display text-[26px] font-bold leading-[34px] tracking-tight text-white lg:text-4xl lg:leading-[44px]">Partner with us</h2>
            <p className="text-primary-soft lg:text-lg lg:leading-7">
              Collaborate with AGA to expand scholarships, mentorship, and career pathways for young Africans.
            </p>
          </div>
          <Link href="/partnerships" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-md bg-accent-gold px-8 py-3 text-[15px] font-semibold text-primary transition-colors duration-150 hover:bg-accent-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
            Get in touch <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="border-b border-outline py-12 lg:py-[72px]">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="grid items-center gap-6 rounded-lg border border-outline bg-surface p-6 shadow-sm lg:grid-cols-2 lg:gap-8 lg:p-10">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-primary">Stay updated</h2>
              <p className="text-on-surface-muted">Get curated opportunities and {site.shortName} updates straight to your inbox.</p>
            </div>
            <NewsletterForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
