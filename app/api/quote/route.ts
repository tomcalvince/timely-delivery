import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/validations/quote";

function formatBody(data: Record<string, unknown>) {
  return Object.entries(data)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v ?? ""}`)
    .join("\n");
}

async function sendViaMailgun(text: string, replyTo: string) {
  const key = process.env.MAILGUN_API_KEY;
  const domain = process.env.MAILGUN_DOMAIN;
  const to = process.env.QUOTE_TO ?? "Enquiries@timelydelivery.africa";
  const region = process.env.MAILGUN_REGION === "eu" ? "api.eu.mailgun.net" : "api.mailgun.net";
  if (!key || !domain) {
    return { ok: false as const, error: "Email is not configured on the server." };
  }
  const body = new URLSearchParams({
    from: `Timely Website <postmaster@${domain}>`,
    to,
    subject: "New quote request — timelydelivery.africa",
    text,
    "h:Reply-To": replyTo,
  });
  const res = await fetch(`https://${region}/v3/${domain}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`api:${key}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });
  if (!res.ok) {
    return { ok: false as const, error: "Mail provider rejected the message." };
  }
  return { ok: true as const };
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = quoteSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }
  const text = formatBody(parsed.data as unknown as Record<string, unknown>);
  const result = await sendViaMailgun(text, parsed.data.email);
  if (!result.ok) {
    if (process.env.NODE_ENV === "development") {
      console.log("Quote (dev, email not sent):\n", text);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ error: result.error }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}