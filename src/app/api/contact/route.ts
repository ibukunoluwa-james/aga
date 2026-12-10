import { clean, deliver, isEmail, limited } from "@/lib/submit";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (limited(ip)) return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });
  if (clean(body.website)) return Response.json({ ok: true }); // honeypot: silently drop bots

  const type = body.type === "partnership" ? "partnership" : "contact";
  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 254),
    organisation: clean(body.organisation, 160),
    message: clean(body.message, 4000),
  };
  if (!data.name || !isEmail(data.email) || data.message.length < 10)
    return Response.json({ error: "Please complete name, a valid email and a message." }, { status: 422 });

  const ok = await deliver(type, data).catch(() => false);
  return ok ? Response.json({ ok: true }) : Response.json({ error: "Could not send. Please try again." }, { status: 502 });
}
