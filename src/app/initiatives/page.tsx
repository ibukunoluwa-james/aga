import type { Metadata } from "next";
import Link from "next/link";
import { initiatives } from "@/content/initiatives";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our initiatives",
  description: "The programmes that sit under African Genius Accelerator.",
};

export default function Initiatives() {
  return (
    <>
      <PageHeader
        eyebrow="Our initiatives"
        title="Programmes with a shared purpose"
        intro="Each initiative has its own focus, and all of them sit under AGA."
      />
      <Section flush>
        <div className="grid gap-6 md:grid-cols-2">
          {initiatives.map((i) => (
            <Link
              key={i.slug}
              href={`/initiatives/${i.slug}`}
              className="box-border flex min-h-[300px] max-w-[620px] flex-col justify-between gap-7 rounded-2xl bg-ink p-7 text-white md:min-h-[340px] md:p-9"
            >
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-warm">Initiative</span>
              <span className="flex flex-col gap-3">
                <span className="font-display text-[28px] font-semibold md:text-[32px]">{i.name}</span>
                <span className="text-base leading-[1.6] text-warm">{i.summary}</span>
                <span className="font-semibold">Learn more <span className="text-clay-soft">→</span></span>
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
