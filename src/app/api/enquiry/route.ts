import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquirySummary, parseEnquiry } from "@/lib/enquiry";

/**
 * Receives enquiry-form submissions and emails them via Gmail SMTP.
 *
 * Set in .env locally and in the hosting environment:
 *   MAIL_USER  Gmail address that sends the email
 *   MAIL_PASS  Google app password for that account (not the login password)
 *   MAIL_TO    where enquiries go, e.g. your sales inbox
 *   MAIL_CC    optional; address(es) to copy, comma-separated
 *
 * Without the first three, development logs the enquiry to the console, and production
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

  const { MAIL_USER, MAIL_PASS, MAIL_TO, MAIL_CC } = process.env;

  if (!MAIL_USER || !MAIL_PASS || !MAIL_TO) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] Email not configured; enquiry received:\n" + enquirySummary(data));
      return NextResponse.json({ ok: true });
    }
    console.error("[enquiry] MAIL_USER / MAIL_PASS / MAIL_TO not set; enquiry not delivered.");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: MAIL_USER, pass: MAIL_PASS },
      connectionTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: { name: "RajasthanRoutes", address: MAIL_USER },
      to: MAIL_TO,
      cc: MAIL_CC || undefined,
      replyTo: data.email,
      subject: `New Rajasthan enquiry: ${data.name} (${data.adults} adult${data.adults === 1 ? "" : "s"}${data.startDate ? `, ${data.startDate}` : ""})`,
      text: enquirySummary(data),
    });
  } catch (err) {
    console.error("[enquiry] Email send failed", err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
