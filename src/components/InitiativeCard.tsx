import Link from "next/link";
import type { Initiative } from "@/content/initiatives";
import { Arrow } from "@/components/ui";

/** One initiative, shown wide: what it is on the left, what it does on the right. */
function Feature({ i, n, surface }: { i: Initiative; n: number; surface: string }) {
  return (
    <Link
      href={`/initiatives/${i.slug}`}
      className={`reveal group grid overflow-hidden rounded-2xl text-white transition-colors duration-300 lg:grid-cols-[1.15fr_1fr] ${surface}`}
    >
      <div className="flex flex-col justify-between gap-10 p-7 md:p-10 lg:min-h-[380px] lg:p-12">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-warm">Initiative {String(n).padStart(2, "0")}</span>
        <div className="flex flex-col gap-4">
          <span className="font-display text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[48px]">{i.name}</span>
          <span className="max-w-[520px] text-base leading-[1.6] text-warm md:text-lg">{i.summary}</span>
          <span className="mt-2 inline-flex items-center gap-2 font-semibold">
            Learn more <Arrow className="text-clay-soft" />
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-5 border-t border-footline p-7 md:p-10 lg:border-l lg:border-t-0 lg:p-12">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-warm">What it does</span>
        <ul className="m-0 flex list-none flex-col p-0">
          {i.activities.map((a) => (
            <li key={a} className="flex items-start gap-3.5 border-b border-footline py-3.5 text-[15px] leading-[1.5] md:text-base">
              <span aria-hidden="true" className="mt-2 size-2 flex-none rounded-full bg-accent" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}

function Card({ i, n, surface }: { i: Initiative; n: number; surface: string }) {
  return (
    <Link
      href={`/initiatives/${i.slug}`}
      className={`reveal group box-border flex min-h-[300px] flex-col justify-between gap-7 rounded-2xl p-7 text-white transition-colors duration-300 md:min-h-[340px] md:p-9 ${surface}`}
      style={{ "--i": n - 1 } as React.CSSProperties}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-warm">Initiative {String(n).padStart(2, "0")}</span>
      <span className="flex flex-col gap-3">
        <span className="font-display text-[28px] font-semibold md:text-[32px]">{i.name}</span>
        <span className="text-base leading-[1.6] text-warm">{i.summary}</span>
        <span className="inline-flex items-center gap-2 font-semibold">
          Learn more <Arrow className="text-clay-soft" />
        </span>
      </span>
    </Link>
  );
}

/**
 * Initiatives list: a single initiative gets the wide feature layout instead of a lonely card in a grid.
 * `start` numbers the cards from a later initiative; `raised` lifts the cards when the list sits on ink.
 */
export default function Initiatives({ items, start = 1, raised = false }: { items: Initiative[]; start?: number; raised?: boolean }) {
  const surface = raised ? "bg-ink-soft hover:bg-footline" : "bg-ink hover:bg-ink-soft";
  if (items.length === 1) return <Feature i={items[0]} n={start} surface={surface} />;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((i, k) => (
        <Card key={i.slug} i={i} n={start + k} surface={surface} />
      ))}
    </div>
  );
}
