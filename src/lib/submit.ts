import "server-only";

type Kind = "contact" | "partnership" | "newsletter";

const rate = new Map<string, { n: number; t: number }>();

/** Basic in-memory rate limit (per server instance). Replace with a shared store in production. */
export function limited(ip: string, max = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const e = rate.get(ip);
  if (!e || now - e.t > windowMs) {
    rate.set(ip, { n: 1, t: now });
    return false;
  }
  e.n += 1;
  return e.n > max;
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254;

/**
 * Delivery hook. Set FORM_WEBHOOK_URL to forward submissions (e.g. to an email
 * service or automation). Without it, submissions are only logged: a database
 * and mail provider are still to be chosen (spec 2.3).
 */
export async function deliver(kind: Kind, data: Record<string, string>) {
  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) {
    console.log(`[form:${kind}]`, data);
    return true;
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ kind, receivedAt: new Date().toISOString(), ...data }),
  });
  return res.ok;
}

export function clean(v: unknown, max = 2000) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}
