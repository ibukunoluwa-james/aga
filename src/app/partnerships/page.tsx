import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { AsideBlock, DotList, FormCard, FormLayout, PageHeader, Section } from "@/components/ui";
import { ContactForm } from "@/components/Forms";

export const metadata: Metadata = pageMeta({ title: "Partnerships", description: "Partner with AGA to widen access to opportunities.", path: "/partnerships" });

const partners = ["Institutions", "Organisations", "Foundations", "Sponsors", "Development partners"];

export default function Partnerships() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title="Work with us to widen access"
        intro="We collaborate with institutions, organisations, foundations, sponsors and development partners."
      />
      <Section tone="panel">
        <FormLayout
          aside={
            <>
              <AsideBlock label="Who we work with">
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {partners.map((p) => (
                    <li key={p} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-[15px] font-semibold">{p}</li>
                  ))}
                </ul>
              </AsideBlock>
              <AsideBlock label="What to include">
                <DotList
                  items={[
                    "Your organisation and your role in it",
                    "What you have in mind, in a few lines",
                    "Any timelines or locations that matter",
                  ]}
                />
              </AsideBlock>
              <AsideBlock label="What happens next">
                <p className="m-0 max-w-[440px] text-pretty text-base leading-[1.6] text-grey">
                  Your message goes to the AGA team, and we reply by email to the address you give us.
                </p>
              </AsideBlock>
            </>
          }
        >
          <FormCard>
            <div className="flex flex-col gap-6">
              <h2 className="m-0 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[32px]">Start a conversation</h2>
              <ContactForm type="partnership" />
            </div>
          </FormCard>
        </FormLayout>
      </Section>
    </>
  );
}
