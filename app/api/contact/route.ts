import { NextResponse } from "next/server";
import { Resend } from "resend";

// Needs the Node runtime (not edge) for the Resend SDK, and must run per
// request rather than be statically optimized.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The recipient and sender live only on the server, never in the client
// bundle. CONTACT_TO defaults to the stand-in inbox; CONTACT_FROM defaults to
// Resend's shared onboarding sender (swap for a verified domain later).
const TO = process.env.CONTACT_TO || "matthewball820@gmail.com";
const FROM = process.env.CONTACT_FROM || "Acacia Faucett <onboarding@resend.dev>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = {
  name?: string;
  email?: string;
  message?: string;
  company?: string; // honeypot
};

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { ok: false, error: "The contact form is not configured yet." },
      { status: 503 }
    );
  }

  let data: Payload;
  try {
    data = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  // Honeypot: real people leave this hidden field empty; bots fill it. Pretend
  // success so the bot gets no signal.
  if (data.company && data.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const message = (data.message || "").trim();

  if (!name || !message) {
    return NextResponse.json(
      { ok: false, error: "Please include your name and a message." },
      { status: 422 }
    );
  }
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "That email address does not look right." },
      { status: 422 }
    );
  }

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: email || undefined,
      subject: `Website message from ${name}`,
      text: `${message}\n\n---\nFrom: ${name}${email ? ` <${email}>` : " (no email given)"}\nSent from the contact form on the website.`,
    });
    if (error) {
      return NextResponse.json(
        { ok: false, error: "Could not send the message. Please try again." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not send the message. Please try again." },
      { status: 502 }
    );
  }
}
