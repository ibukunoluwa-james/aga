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

const field = "mt-1 min-h-12 w-full rounded-md border border-outline-strong bg-surface px-4 py-3 text-primary placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary";
const button =
  "min-h-12 rounded-md bg-accent-gold px-6 py-3 text-[15px] font-semibold text-primary transition-colors duration-150 hover:bg-accent-gold-hover disabled:opacity-60";

function Status({ s, ok }: { s: State; ok: string }) {
  return (
    <div role="status" aria-live="polite" className="mt-3 text-sm">
      {s.status === "done" && <p className="font-semibold text-teal-dark">{ok}</p>}
      {s.status === "error" && <p className="font-semibold text-terracotta-dark">{s.message}</p>}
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
    <form onSubmit={onSubmit} className="relative max-w-xl space-y-4">
      <Honeypot />
      <label className="block font-medium">Name
        <input name="name" required maxLength={120} autoComplete="name" className={field} />
      </label>
      <label className="block font-medium">Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      {type === "partnership" && (
        <label className="block font-medium">Organisation
          <input name="organisation" maxLength={160} autoComplete="organization" className={field} />
        </label>
      )}
      <label className="block font-medium">
        {type === "partnership" ? "How would you like to partner with us?" : "Message"}
        <textarea name="message" required minLength={10} maxLength={4000} rows={6} className={field} />
      </label>
      <button disabled={s.status === "sending"} className={button}>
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
    <form onSubmit={onSubmit} className="relative max-w-xl">
      <Honeypot />
      <div className={compact ? "flex flex-col gap-2 sm:flex-row" : "space-y-3"}>
        <label className="block flex-1 font-medium">
          <span className={compact ? "sr-only" : ""}>Email address</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
        <button disabled={s.status === "sending"} className={`${button} ${compact ? "self-end" : ""}`}>
          {s.status === "sending" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2 text-sm text-on-surface-muted">
        <input type="checkbox" name="consent" required className="mt-1" />
        I agree to receive the AGA newsletter and can unsubscribe at any time. We will email you to confirm.
      </label>
      <Status s={s} ok="Almost done. Check your inbox to confirm your subscription." />
    </form>
  );
}
