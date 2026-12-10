import { clean, deliver, isEmail, limited } from "@/lib/submit";

/** Spec F12 asks for double opt-in: the confirmation email is sent by the chosen newsletter provider (to be connected). */
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (limited(ip)) return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (clean(body.website)) return Response.json({ ok: true });

  const email = clean(body.email, 254);
  if (!isEmail(email) || body.consent !== true)
    return Response.json({ error: "Enter a valid email and tick the consent box." }, { status: 422 });

  const ok = await deliver("newsletter", { email, consentAt: new Date().toISOString() }).catch(() => false);
  return ok ? Response.json({ ok: true }) : Response.json({ error: "Could not subscribe. Please try again." }, { status: 502 });
}
