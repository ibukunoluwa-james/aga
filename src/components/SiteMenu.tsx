"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/config/site";

/** Each letter sits in a two-copy track; on hover the track slides up so the letter "rolls". */
function Roll({ label }: { label: string }) {
  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="flex">
        {[...label].map((ch, i) => {
          const c = ch === " " ? "\u00A0" : ch;
          return (
            <span key={i} className="menu-roll-char">
              <span className="menu-roll-track" style={{ "--i": i } as React.CSSProperties}>
                <span>{c}</span>
                <span>{c}</span>
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}

const meta =
  "text-xs uppercase tracking-[0.08em] text-mute transition-colors duration-200 hover:text-ink";

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    openBtn.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const tab = open ? 0 : -1;

  return (
    <>
      <button
        ref={openBtn}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label="Open menu"
        className="site-menu-btn group/menu grid size-11 place-items-center rounded-full border border-hair bg-page transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-px hover:bg-soft active:scale-95"
      >
        <span aria-hidden="true" className="flex w-[18px] flex-col items-end gap-[5px]">
          <span className="h-[1.5px] w-full rounded-full bg-current" />
          <span className="h-[1.5px] w-full origin-right scale-x-[0.6] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover/menu:scale-x-100" />
        </span>
      </button>

      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        data-open={open}
        className="menu-curtain fixed inset-0 z-[80] overflow-y-auto bg-page"
      >
        <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col px-5 md:px-16">
          <div className="menu-fade flex h-16 shrink-0 items-center justify-between xl:h-[72px]">
            <span className="font-display text-[22px] font-bold tracking-[0.04em] xl:text-2xl">AGA</span>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close menu"
              tabIndex={tab}
              className="group/close grid size-11 place-items-center rounded-full border border-hair transition-colors duration-200 hover:border-ink"
            >
              <span aria-hidden="true" className="relative block size-4 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/close:rotate-90">
                <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Primary" className="flex-1 pb-12 pt-[clamp(1.5rem,7vh,4rem)]">
            <ol className="menu-list flex flex-col">
              {nav.map((n, i) => {
                const current = isCurrent(n.href) || (n.href === "/news" && path.startsWith("/resources"));
                return (
                <li key={n.href} className="overflow-hidden">
                  <div className="menu-item" style={{ "--n": i } as React.CSSProperties}>
                    <Link
                      href={n.href}
                      tabIndex={tab}
                      onClick={() => setOpen(false)}
                      aria-current={current ? "page" : undefined}
                      className="menu-link flex items-start gap-3 py-1 font-display text-[clamp(1.75rem,7vw,6rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] outline-offset-4 hover:!opacity-100 sm:gap-5"
                    >
                      <Roll label={n.label} />
                      <span aria-hidden="true" className={`mt-[0.35em] font-sans text-[11px] font-normal leading-none tracking-normal tabular-nums sm:text-xs ${current ? "text-accent-ink" : "text-mute"}`}>
                        {current ? "● " : ""}{String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </div>
                </li>
                );
              })}
            </ol>
          </nav>

          <div className="menu-fade grid shrink-0 gap-8 pb-8 leading-none sm:grid-cols-3 sm:pb-12">
            <ul className="flex flex-col gap-3.5">
              {site.whatsappChannelUrl && (
                <li><a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" tabIndex={tab} className={meta}>WhatsApp channel ↗</a></li>
              )}
              {Object.entries(site.social).filter(([, u]) => u).map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" tabIndex={tab} className={meta}>{name} ↗</a></li>
              ))}
              <li><Link href="/newsletter" tabIndex={tab} onClick={() => setOpen(false)} className={meta}>Newsletter</Link></li>
            </ul>
            <ul className="flex flex-col gap-3.5 sm:self-end">
              {site.contactEmail && <li><a href={`mailto:${site.contactEmail}`} tabIndex={tab} className={meta}>{site.contactEmail}</a></li>}
              <li><Link href="/privacy" tabIndex={tab} onClick={() => setOpen(false)} className={meta}>Privacy</Link></li>
              <li><Link href="/terms" tabIndex={tab} onClick={() => setOpen(false)} className={meta}>Terms</Link></li>
            </ul>
            <p className={`${meta} m-0 sm:self-end sm:text-right`}>{site.name}</p>
          </div>
        </div>
      </div>
    </>
  );
}
