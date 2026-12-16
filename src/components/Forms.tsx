"use client";

import { useState, type FormEvent } from "react";

type State = { status: "idle" | "sending" | "done" | "error"; message?: string };

async function post(url: string, payload: unknown): Promise<State> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok ? { status: "done" } : { status: "error", message: json.error ?? "Something went wrong." };
  } catch {
    return { status: "error", message: "Network error. Please try again." };
  }
}

const field = "w-full box-border h-[52px] rounded-xl border border-stone bg-white px-4 text-base text-ink placeholder:text-mute";
const label = "flex flex-col gap-2 text-sm font-semibold";
const button =
  "h-14 rounded-full bg-accent px-[30px] text-base font-semibold text-white disabled:opacity-60";

function Status({ s, ok }: { s: State; ok: string }) {
  return (
    <div role="status" aria-live="polite" className="mt-3 text-sm">
      {s.status === "done" && <p className="font-semibold ">{ok}</p>}
      {s.status === "error" && <p className="font-semibold underline">{s.message}</p>}
    </div>
  );
}

/** Honeypot field: hidden from people, filled by bots. */
const Honeypot = () => (
  <div className="absolute -left-[9999px]" aria-hidden="true">
    <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
  </div>
);

export function ContactForm({ type }: { type: "contact" | "partnership" }) {
  const [s, setS] = useState<State>({ status: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    setS({ status: "sending" });
    const r = await post("/api/contact", { ...d, type });
    setS(r);
    if (r.status === "done") form.reset();
  }
  return (
    <form onSubmit={onSubmit} className="relative flex w-full max-w-[640px] flex-col gap-[18px]">
      <Honeypot />
      <label className={label}>Name
        <input name="name" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className={label}>Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      {type === "partnership" && (
        <label className={label}>Organisation
          <input name="organisation" maxLength={160} autoComplete="organization" className={field} />
        </label>
      )}
      <label className={label}>
        {type === "partnership" ? "How would you like to partner with us?" : "Message"}
        <textarea name="message" required minLength={10} maxLength={4000} rows={6} className={`${field} h-[140px] resize-y py-3.5`} />
      </label>
      <button disabled={s.status === "sending"} className={`${button} self-start`}>
        {s.status === "sending" ? "Sending…" : "Send message"}
      </button>
      <Status s={s} ok="Thank you. We have received your message." />
    </form>
  );
}

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [s, setS] = useState<State>({ status: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setS({ status: "sending" });
    const r = await post("/api/newsletter", { email: d.get("email"), website: d.get("website"), consent: d.get("consent") === "on" });
    setS(r);
    if (r.status === "done") form.reset();
  }
  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-[640px]">
      <Honeypot />
      <div className={compact ? "flex flex-col gap-2 sm:flex-row" : "flex flex-col gap-[18px]"}>
        <label className={`${label} flex-1`}>
          <span className={compact ? "sr-only" : ""}>Email address</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
        <button disabled={s.status === "sending"} className={`${button} ${compact ? "" : "self-start"}`}>
          {s.status === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <label className="mt-[18px] flex items-start gap-3 text-[15px] leading-[1.5] text-grey">
        <input type="checkbox" name="consent" required className="mt-px size-[22px] flex-none accent-accent" />
        I agree to receive the AGA newsletter and can unsubscribe at any time. We will email you to confirm.
      </label>
      <Status s={s} ok="Almost done. Check your inbox to confirm your subscription." />
    </form>
  );
}
