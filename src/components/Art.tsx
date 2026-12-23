/**
 * Brand graphics drawn in code, so the site has finished visuals before photography exists.
 * Everything here is decorative: each piece sits next to real text and is hidden from screen readers.
 */

const rd = (n: number) => Math.round(n * 100) / 100;

type Ring = { ring: string; tick: string; lit: string; arc: string; knob: string };

/** The "How AGA helps" dial: ring, outer ticks, and a clay arc that has travelled `progress` of the way round. */
function Dial({ progress, colors, ticks = 60, stroke = 1 }: { progress: number; colors: Ring; ticks?: number; stroke?: number }) {
  const C = 200;
  const R = 150;
  const circ = 2 * Math.PI * R;
  const end = -Math.PI / 2 + progress * 2 * Math.PI;
  return (
    <svg viewBox="0 0 400 400" className="block size-full overflow-visible" aria-hidden="true" focusable="false">
      <circle cx={C} cy={C} r={R} fill="none" style={{ stroke: colors.ring }} strokeWidth={2 * stroke} />
      {Array.from({ length: ticks }, (_, i) => {
        const a = -Math.PI / 2 + (i / ticks) * 2 * Math.PI;
        const major = i % (ticks / 6) === 0;
        const r1 = R + 8;
        const r2 = R + (major ? 28 : 17);
        return (
          <line
            key={i}
            x1={rd(C + r1 * Math.cos(a))}
            y1={rd(C + r1 * Math.sin(a))}
            x2={rd(C + r2 * Math.cos(a))}
            y2={rd(C + r2 * Math.sin(a))}
            style={{ stroke: i / ticks <= progress ? colors.lit : colors.tick }}
            strokeWidth={(major ? 3 : 2) * stroke}
            strokeLinecap="round"
          />
        );
      })}
      <circle
        cx={C}
        cy={C}
        r={R}
        fill="none"
        style={{ stroke: colors.arc }}
        strokeWidth={7 * stroke}
        strokeLinecap="round"
        strokeDasharray={`${rd(progress * circ)} ${rd(circ)}`}
        transform={`rotate(-90 ${C} ${C})`}
      />
      <circle cx={rd(C + R * Math.cos(end))} cy={rd(C + R * Math.sin(end))} r={11 * stroke} style={{ fill: colors.arc, stroke: colors.knob }} strokeWidth={4 * stroke} />
    </svg>
  );
}

export type CoverTone = "ink" | "soft" | "clay";

const coverTones: Record<CoverTone, { box: string; label: string; mark: string; ring: Ring }> = {
  ink: {
    box: "bg-ink",
    label: "text-warm",
    mark: "text-page",
    ring: { ring: "var(--color-footline)", tick: "var(--color-grey)", lit: "var(--color-page)", arc: "var(--color-page)", knob: "var(--color-ink)" },
  },
  soft: {
    box: "bg-soft",
    label: "text-grey",
    mark: "text-ink",
    ring: { ring: "var(--color-warm)", tick: "var(--color-warm)", lit: "var(--color-ink)", arc: "var(--color-ink)", knob: "var(--color-soft)" },
  },
  clay: {
    box: "bg-accent",
    label: "text-white",
    mark: "text-white",
    ring: { ring: "rgb(255 255 255 / 0.3)", tick: "rgb(255 255 255 / 0.32)", lit: "white", arc: "var(--color-ink)", knob: "var(--color-accent)" },
  },
};

/**
 * Card cover for news posts and guides: a tone, a small label, a large mark, and a slice of the dial.
 * The dial turns a little when its card (a `group`) is hovered.
 */
export function Cover({
  tone,
  label,
  mark,
  progress = 1 / 3,
  className = "",
}: {
  tone: CoverTone;
  label: string;
  mark: string;
  progress?: number;
  className?: string;
}) {
  const t = coverTones[tone];
  return (
    <div aria-hidden="true" className={`relative isolate overflow-hidden ${t.box} ${className}`}>
      <div className="absolute -bottom-[42%] -right-[16%] aspect-square h-[128%] transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:rotate-[24deg]">
        <Dial progress={progress} colors={t.ring} />
      </div>
      <span className={`absolute left-5 top-[18px] text-[11px] font-semibold uppercase tracking-[0.14em] md:left-6 md:top-5 md:text-xs ${t.label}`}>{label}</span>
      <span className={`absolute bottom-3 left-5 font-display text-[clamp(44px,7vw,84px)] font-bold leading-none tracking-[-0.04em] md:bottom-4 md:left-6 ${t.mark}`}>
        {mark}
      </span>
    </div>
  );
}

/** Quiet dial for the right side of page headers (large screens only). */
const markTones = {
  page: { ring: "var(--color-hair)", tick: "var(--color-hair)", lit: "var(--color-warm)", arc: "var(--color-clay-soft)", knob: "var(--color-page)" },
  clay: { ring: "rgb(255 255 255 / 0.22)", tick: "rgb(255 255 255 / 0.22)", lit: "rgb(255 255 255 / 0.5)", arc: "var(--color-ink)", knob: "var(--color-accent)" },
};

export function DialMark({ progress = 1 / 6, tone = "page" }: { progress?: number; tone?: keyof typeof markTones }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-[-3%] top-1/2 hidden aspect-square h-[min(460px,84%)] -translate-y-1/2 xl:block">
      <div className="dial-drift size-full">
        <Dial progress={progress} stroke={0.55} colors={markTones[tone]} />
      </div>
    </div>
  );
}

/** What every channel post contains, drawn as a post with its fields labelled. Shown until the channel link exists. */
export function PostPreview() {
  const rows: [string, string][] = [
    ["Title", "78%"],
    ["Provider", "52%"],
    ["Who is eligible", "88%"],
    ["Deadline", "40%"],
  ];
  return (
    <figure className="m-0 w-full max-w-[440px] justify-self-center lg:justify-self-end">
      <div className="rounded-[22px] bg-chip p-4 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] md:p-5">
        <div className="flex items-center gap-3 px-1 pb-4">
          <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-accent font-display text-sm font-bold text-white">A</span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold text-page">AGA Opportunity Desk</span>
            <span className="text-xs text-warm">Channel · one post per opportunity</span>
          </span>
        </div>
        <div className="flex flex-col gap-3.5 rounded-2xl bg-ink-soft p-5">
          {rows.map(([label, width]) => (
            <div key={label} className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-clay-soft">{label}</span>
              <span aria-hidden="true" className="h-2.5 rounded-full bg-footline" style={{ width }} />
            </div>
          ))}
          <span className="mt-1 inline-flex h-10 items-center gap-2 self-start rounded-full border border-dashed border-stone px-4 text-[13px] font-semibold text-warm">
            Apply on the official page <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
      <figcaption className="mt-3 px-1 text-[13px] leading-normal text-warm">Every post uses the same format, so you can see at a glance whether it fits you.</figcaption>
    </figure>
  );
}

/** Empty state for the join QR code: says what will appear and what to do meanwhile. */
export function QrSlot() {
  // A schematic QR: three finder squares and a scatter of modules.
  const modules = [
    [9, 1], [11, 2], [9, 4], [12, 5], [10, 7], [1, 9], [3, 10], [5, 9], [7, 11], [9, 9], [11, 10], [13, 9],
    [10, 12], [12, 13], [9, 14], [13, 12], [3, 12], [6, 13], [11, 6], [14, 14],
  ];
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x={x + 1.75} y={y + 1.75} width="1.5" height="1.5" rx="0.3" fill="currentColor" />
    </g>
  );
  return (
    <div className="flex w-60 flex-col items-center gap-4 rounded-2xl border border-dashed border-stone bg-white/70 p-6 text-center">
      <svg viewBox="-0.5 -0.5 16.5 16.5" className="size-24 text-stone" aria-hidden="true" focusable="false">
        {finder(0, 0)}
        {finder(11, 0)}
        {finder(0, 11)}
        {modules.map(([x, y]) => (
          <rect key={`${x}.${y}`} x={x} y={y} width="1.2" height="1.2" rx="0.25" fill="currentColor" />
        ))}
      </svg>
      <div className="flex flex-col gap-1.5">
        <p className="m-0 text-[15px] font-semibold">QR code coming soon</p>
        <p className="m-0 text-[13px] leading-normal text-grey">It appears here when the channel opens. On a phone, the button does the same job.</p>
      </div>
    </div>
  );
}
