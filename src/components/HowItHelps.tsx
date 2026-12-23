"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { k: "Information", title: "Information and awareness", text: "Identifying and sharing relevant opportunities people may otherwise not know about." },
  { k: "Access", title: "Access and exposure", text: "Connecting individuals to opportunities beyond their immediate environments." },
  { k: "Guidance", title: "Guidance and preparation", text: "Helping people understand requirements, assess eligibility and navigate application processes." },
  { k: "Capacity", title: "Capacity development", text: "Encouraging skills acquisition, training, volunteering and professional development." },
  { k: "Networking", title: "Networking and connection", text: "Creating pathways to connect individuals with institutions, professionals, mentors and relevant networks." },
  { k: "Empowerment", title: "Empowerment", text: "Helping people maximise their potential and use available opportunities to create meaningful change in their lives and communities." },
];

const N = STEPS.length;
const R = 352; // ring radius (in the 760 viewBox)
const CIRC = 2 * Math.PI * R;
const INTRO_END = 0.12;
const STEPS_END = 0.94;
const DESKTOP_MIN = 1024; // phones and tablets use the mobile layout

// Round so server-rendered and client-rendered trig results always match exactly.
const rd = (x: number) => Math.round(x * 100) / 100;
const cl = (x: number) => Math.min(1, Math.max(0, x));
const sm = (x: number) => {
  const t = cl(x);
  return t * t * (3 - 2 * t);
};

/** Scroll progress p at which step i rests: the middle of its segment, where its text is fully shown. */
const restP = (i: number) => INTRO_END + ((i + 0.5) / N) * (STEPS_END - INTRO_END);
/** Where the card has not opened yet, then each step's resting point. */
const SNAPS = [0, ...STEPS.map((_, i) => restP(i))];
/** How far past a resting point (as a share of the gap) a scroll must go before it carries on to the next one. */
const SNAP_PUSH = 0.12;

const headerH = () => (window.innerWidth >= 1280 ? 72 : 64);

/** Page scroll position that puts the section at progress q. */
function scrollYFor(el: HTMLElement, q: number) {
  const stickyH = window.innerHeight - headerH();
  return el.getBoundingClientRect().top + window.scrollY - headerH() + q * (el.offsetHeight - stickyH);
}

function scrollToProgress(el: HTMLElement, q: number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.round(scrollYFor(el, q)), behavior: reduce ? "instant" : "smooth" });
}

/** Opacity and offset of step i's text, given dial progress pd (0..1). */
function stepFade(i: number, p: number, pd: number) {
  const u = pd * N - i; // 0..1 inside this step's segment
  // Step 1 fades in while the intro fades out, so the circle is never empty.
  const fin = i === 0 ? sm((p - 0.085) / 0.045) : sm(u / 0.18);
  const fout = i === N - 1 ? 0 : sm((u - 0.82) / 0.18);
  const opacity = i > 0 && p < INTRO_END ? 0 : fin * (1 - fout);
  return { opacity, y: (1 - fin) * 20 - fout * 14 };
}

function StepText({ i, p, pd, compact }: { i: number; p: number; pd: number; compact?: boolean }) {
  const s = STEPS[i];
  const { opacity, y } = stepFade(i, p, pd);
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center text-center ${compact ? "justify-start gap-2.5" : "justify-center gap-3.5"}`}
      style={{ opacity, transform: `translateY(${rd(y)}px)` }}
    >
      <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-[0.06em] text-white">{i + 1} / {N}</span>
      <div className={`font-display font-semibold tracking-[-0.02em] ${compact ? "text-[23px] leading-[1.15]" : "text-[30px] leading-[1.15]"}`}>{s.title}</div>
      <p className={`m-0 text-grey ${compact ? "text-[15px] leading-[1.5]" : "max-w-[340px] text-base leading-[1.6]"}`}>{s.text}</p>
    </div>
  );
}

export default function HowItHelps({ skipTo }: { skipTo?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const [size, setSize] = useState(900); // desktop: dial box size in px
  const [dial, setDial] = useState(340); // mobile: dial diameter in px
  const [desk, setDesk] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const w = window.innerWidth;
      const top = w >= 1280 ? 72 : 64;
      const stickyH = window.innerHeight - top;
      const r = el.getBoundingClientRect();
      setP(cl((top - r.top) / (r.height - stickyH)));
      setDesk(w >= DESKTOP_MIN);
      setSize(Math.max(280, Math.min(900, Math.min(w - 120, stickyH - 40))));
      // room below the dial: top margin 64 + gap 26 + text 150 + aside 90
      setDial(Math.round(Math.max(220, Math.min(w * 0.87, 560, stickyH - 330))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Gentle snap: when scrolling stops inside the dial, wait a beat, then drift to a step so it never
  // rests between two. It leans the way you were scrolling, so a small nudge moves on a step instead
  // of falling back. Any new scroll, tap or key press takes over at once.
  useEffect(() => {
    let lastY = window.scrollY;
    let timer = 0;
    let delay = 0;
    let anim = 0;
    let touching = false;
    const stop = () => {
      window.clearTimeout(delay);
      if (anim) cancelAnimationFrame(anim);
      anim = 0;
    };
    const glide = (to: number) => {
      const from = window.scrollY;
      const dist = to - from;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: to, behavior: "instant" });
        return;
      }
      // Longer moves take a little longer, between 650 ms and 1.1 s, easing out softly.
      const dur = Math.min(1100, 650 + Math.abs(dist) * 0.6);
      const t0 = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - t, 4);
        window.scrollTo({ top: Math.round(from + dist * e), behavior: "instant" });
        if (t < 1) anim = requestAnimationFrame(frame);
        else {
          anim = 0;
          lastY = window.scrollY;
        }
      };
      anim = requestAnimationFrame(frame);
    };
    const settle = () => {
      if (anim) return; // our own glide is moving the page
      const el = sectionRef.current;
      const y = window.scrollY;
      const dir = Math.sign(y - lastY);
      lastY = y;
      if (!el || touching) return;
      const stickyH = window.innerHeight - headerH();
      const span = el.offsetHeight - stickyH;
      const q = (headerH() - el.getBoundingClientRect().top) / span;
      const last = SNAPS[SNAPS.length - 1];
      if (q <= 0 || q >= last) return; // before the card opens, or on the last step: scroll freely
      let k = 0;
      while (SNAPS[k + 1] <= q) k++;
      const frac = (q - SNAPS[k]) / (SNAPS[k + 1] - SNAPS[k]);
      const to = dir > 0 ? (frac > SNAP_PUSH ? k + 1 : k) : dir < 0 ? (frac < 1 - SNAP_PUSH ? k : k + 1) : frac < 0.5 ? k : k + 1;
      const target = Math.round(scrollYFor(el, SNAPS[to]));
      if (Math.abs(target - y) < 2) return;
      window.clearTimeout(delay);
      delay = window.setTimeout(() => glide(target), 180);
    };
    const hasScrollEnd = "onscrollend" in window;
    // Browsers without scrollend: settle once scrolling has been still for a moment.
    const onScroll = () => {
      if (anim) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 160);
    };
    const takeOver = () => stop();
    const onTouchStart = () => {
      touching = true;
      stop();
    };
    const onTouchEnd = () => {
      touching = false;
      if (!hasScrollEnd) onScroll();
    };
    if (hasScrollEnd) window.addEventListener("scrollend", settle);
    else window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", takeOver, { passive: true });
    window.addEventListener("keydown", takeOver);
    window.addEventListener("pointerdown", takeOver);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("scrollend", settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", takeOver);
      window.removeEventListener("keydown", takeOver);
      window.removeEventListener("pointerdown", takeOver);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.clearTimeout(timer);
      stop();
    };
  }, []);

  const goTo = (i: number) => {
    if (sectionRef.current) scrollToProgress(sectionRef.current, restP(i));
  };

  const pd = cl((p - INTRO_END) / (STEPS_END - INTRO_END));
  const idx = Math.min(N - 1, Math.floor(pd * N));
  const intro = sm(p / INTRO_END); // 0 -> 1 while the card opens
  const introO = 1 - sm((p - 0.07) / 0.05);
  const asideO = sm((p - 0.04) / 0.08);
  const arcOpacity = sm(p / INTRO_END);
  const started = p >= INTRO_END;
  const angle = -Math.PI / 2 + pd * 2 * Math.PI;

  // The card grows until it fills the whole screen under the header, edge to edge, on every size.
  const inset = (desk ? 80 : 16) * (1 - intro);
  const radius = (desk ? 48 : 28) * (1 - intro);
  const dialScale = rd(desk ? (0.8 + 0.2 * intro) * (size / 900) : 0.86 + 0.14 * intro);

  const ticks = Array.from({ length: 120 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 120) * 2 * Math.PI;
    const major = i % 20 === 0;
    // desktop ticks sit outside the ring, mobile ticks sit inside it
    const r1 = desk ? R + 6 : R - (major ? 46 : 26);
    const r2 = desk ? R + (major ? 24 : 14) : R - 6;
    const reached = i / 120 <= pd && started;
    return {
      key: i,
      x1: rd(380 + r1 * Math.cos(a)),
      y1: rd(380 + r1 * Math.sin(a)),
      x2: rd(380 + r2 * Math.cos(a)),
      y2: rd(380 + r2 * Math.sin(a)),
      stroke: reached ? "#151412" : major ? "#8B877F" : "#D2CFC7",
      w: desk ? (major ? 2.5 : 1.5) : major ? 6 : 3.5,
    };
  });

  const ring = (
    <>
      <circle cx="380" cy="380" r={R} fill="none" stroke={desk ? "#D2CFC7" : "#DEDBD4"} strokeWidth={desk ? 1.5 : 4} />
      {ticks.map((t) => (
        <line key={t.key} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={t.stroke} strokeWidth={t.w} strokeLinecap="round" />
      ))}
      <circle
        cx="380" cy="380" r={R} fill="none" stroke="#C4472D" strokeWidth={desk ? 4 : 9} strokeLinecap="round"
        strokeOpacity={arcOpacity} strokeDasharray={`${rd(pd * CIRC)} 2400`} transform="rotate(-90 380 380)"
      />
    </>
  );

  const counter = desk ? (started ? `${idx + 1} / ${N}` : "Scroll") : started ? `0${idx + 1} / 0${N}` : `— / 0${N}`;

  return (
    <section ref={sectionRef} aria-labelledby="how-aga-helps" className="relative h-[600vh]">
      {/* The dial is a visual, scroll-driven telling of this list; assistive tech reads the list instead.
          Only the step buttons around the dial stay reachable, so keyboard users can jump between steps. */}
      {skipTo && (
        <a
          href={`#${skipTo}`}
          className="pointer-events-none absolute left-5 top-5 z-20 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-page opacity-0 focus:pointer-events-auto focus:opacity-100 lg:left-10"
        >
          Skip past How AGA helps
        </a>
      )}
      <div className="sr-only">
        <h2 id="how-aga-helps">How AGA helps</h2>
        <ol>
          {STEPS.map((s) => (
            <li key={s.k}>
              <strong>{s.title}.</strong> {s.text}
            </li>
          ))}
        </ol>
        <p>Our intention goes beyond sharing information. We want to help bridge the gap between individuals and the opportunities available to them.</p>
      </div>
      <div className="sticky top-16 h-[calc(100svh-64px)] overflow-hidden xl:top-[72px] xl:h-[calc(100svh-72px)]">
        <div
          className="absolute overflow-hidden bg-soft"
          style={{ inset: `${rd(inset)}px`, borderRadius: `${rd(radius)}px` }}
        >
          <div aria-hidden="true" className="absolute left-5 top-[22px] font-display text-xs font-semibold uppercase tracking-[0.1em] text-grey lg:left-10 lg:top-9 lg:text-[13px]">How AGA helps</div>
          <div aria-hidden="true" className="absolute right-5 top-[22px] text-xs tracking-[0.1em] text-grey lg:right-10 lg:top-9 lg:text-[13px]">{counter}</div>

          {desk ? (
            <>
              {/* desktop: big dial, text inside the ring */}
              <div
                className="absolute left-1/2 top-1/2 h-[900px] w-[900px]"
                style={{ margin: "-450px 0 0 -450px", transform: `scale(${dialScale})` }}
              >
                <svg width="760" height="760" viewBox="0 0 760 760" aria-hidden="true" className="absolute left-[70px] top-[70px]">{ring}</svg>
                <div
                  aria-hidden="true"
                  className="absolute box-border h-[18px] w-[18px] rounded-full border-2 border-ink bg-accent"
                  style={{ left: rd(450 + R * Math.cos(angle) - 9), top: rd(450 + R * Math.sin(angle) - 9), opacity: arcOpacity }}
                />
                {/* Each label is a button that jumps straight to its step. */}
                <div role="group" aria-label="Jump to a step" className="pointer-events-none absolute inset-0">
                  {STEPS.map((s, i) => {
                    const a = -Math.PI / 2 + (i * 2 * Math.PI) / N;
                    const active = started && i === idx;
                    return (
                      <button
                        key={s.k}
                        type="button"
                        onClick={() => goTo(i)}
                        aria-label={`Step ${i + 1} of ${N}: ${s.title}`}
                        aria-current={active ? "step" : undefined}
                        className={`group/step pointer-events-auto absolute cursor-pointer whitespace-nowrap rounded-full px-3.5 py-4 font-display text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200 hover:text-ink ${active ? "text-ink" : "text-mute"}`}
                        style={{ left: rd(450 + 404 * Math.cos(a)), top: rd(450 + 404 * Math.sin(a)), transform: "translate(-50%,-50%)" }}
                      >
                        <span
                          className={`transition-shadow duration-200 ${active ? "[box-shadow:inset_0_-.2em_0_var(--color-accent)]" : "group-hover/step:[box-shadow:inset_0_-.2em_0_rgb(21_20_18/0.2)]"}`}
                        >
                          {s.k}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[420px]" style={{ margin: "-150px 0 0 -210px" }}>
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center"
                    style={{ opacity: introO, transform: `translateY(${rd((1 - introO) * -18)}px)` }}
                  >
                    <div className="m-0 font-display text-[44px] font-semibold leading-[1.08] tracking-[-0.025em]">
                      <span className="[box-shadow:inset_0_-.2em_0_#C4472D]">How AGA helps</span>
                    </div>
                    <p className="m-0 text-[15px] leading-normal text-grey">Scroll to move through the process</p>
                  </div>
                  {STEPS.map((_, i) => (
                    <StepText key={i} i={i} p={p} pd={pd} />
                  ))}
                </div>
              </div>
              <p
                aria-hidden="true"
                className="absolute bottom-10 right-10 m-0 hidden w-[320px] text-sm leading-[1.6] text-grey xl:block"
                style={{ opacity: asideO }}
              >
                Our intention goes beyond sharing information. We want to help bridge the gap between individuals and the opportunities available to them.
              </p>
            </>
          ) : (
            /* phones and tablets: dial with the step number inside, step text underneath */
            <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center px-6 pt-16">
              <div className="relative shrink-0" style={{ width: dial, height: dial, transform: `scale(${dialScale})` }}>
                <svg width={dial} height={dial} viewBox="0 0 760 760" aria-hidden="true" className="absolute left-0 top-0">{ring}</svg>
                <div
                  aria-hidden="true"
                  className="absolute box-border rounded-full border-2 border-ink bg-accent"
                  style={{
                    left: rd(((380 + R * Math.cos(angle)) * dial) / 760 - 8),
                    top: rd(((380 + R * Math.sin(angle)) * dial) / 760 - 8),
                    width: 16,
                    height: 16,
                    opacity: arcOpacity,
                  }}
                />
                <div className="pointer-events-none absolute inset-[18%]">
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center"
                    style={{ opacity: introO, transform: `translateY(${rd((1 - introO) * -10)}px)` }}
                  >
                    <div className="m-0 font-display font-semibold leading-[1.1] tracking-[-0.025em]" style={{ fontSize: rd(dial * 0.088) }}>
                      <span className="[box-shadow:inset_0_-.2em_0_#C4472D]">How AGA helps</span>
                    </div>
                    <p className="m-0 leading-[1.4] text-grey" style={{ fontSize: Math.max(12, rd(dial * 0.038)) }}>Scroll to move through the process</p>
                  </div>
                  {STEPS.map((_, i) => {
                    const { opacity, y } = stepFade(i, p, pd);
                    return (
                      <div
                        key={i}
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center font-display font-semibold tracking-[-0.03em]"
                        style={{ opacity, transform: `translateY(${rd(y)}px)` }}
                      >
                        <span className="leading-none" style={{ fontSize: rd(dial * 0.28) }}>{i + 1}</span>
                        <span className="text-mute" style={{ margin: `${rd(dial * 0.09)}px 0 0 6px`, fontSize: rd(dial * 0.065) }}>/ {N}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative mt-[26px] h-[150px] w-full max-w-[520px] shrink-0">
                {STEPS.map((_, i) => (
                  <StepText key={i} i={i} p={p} pd={pd} compact />
                ))}
              </div>

              <p
                className="m-0 mt-2 max-w-[520px] text-center text-[13px] leading-[1.5] text-grey"
                style={{ opacity: asideO }}
              >
                Our intention goes beyond sharing information. We want to help bridge the gap between individuals and the opportunities available to them.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
