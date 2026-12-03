import { NextResponse } from "next/server";
import { enquirySummary, parseEnquiry } from "@/lib/enquiry";

/**
 * Receives enquiry-form submissions and emails them via Resend.
 *
 * Set in the hosting environment:
 *   RESEND_API_KEY      API key from resend.com (free tier is enough)
 *   ENQUIRY_TO_EMAIL    where enquiries go, e.g. your sales inbox
 *   ENQUIRY_FROM_EMAIL  a sender on a domain verified in Resend, e.g. "RajasthanRoutes <enquiries@rajasthanroutes.com>"
 *
 * Without these, development logs the enquiry to the console, and production
 * returns 503 so the visitor is told to use WhatsApp/phone instead of the
 * enquiry being silently lost.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = parseEnquiry(body);

  // Honeypot filled in: pretend success so bots don't retry.
  if (data.website) return NextResponse.json({ ok: true });

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] Email not configured; enquiry received:\n" + enquirySummary(data));
      return NextResponse.json({ ok: true });
    }
    console.error("[enquiry] RESEND_API_KEY / ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL not set; enquiry not delivered.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: ENQUIRY_FROM_EMAIL,
      to: [ENQUIRY_TO_EMAIL],
      reply_to: data.email,
      subject: `New Rajasthan enquiry: ${data.name} (${data.adults + data.children} pax${data.startDate ? `, ${data.startDate}` : ""})`,
      text: enquirySummary(data),
    }),
  });

  if (!res.ok) {
    console.error("[enquiry] Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
