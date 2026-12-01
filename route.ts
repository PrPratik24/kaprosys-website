import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

type ContactBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company_website?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: ContactBody;

  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return badRequest("Invalid request body.");
  }

  // Honeypot trip
  if (body.company_website && body.company_website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (name.length < 2 || name.length > 120) {
    return badRequest("Please enter your name.");
  }
  if (!emailPattern.test(email) || email.length > 160) {
    return badRequest("Please enter a valid email address.");
  }
  if (subject.length < 2 || subject.length > 160) {
    return badRequest("Please enter a subject.");
  }
  if (message.length < 10 || message.length > 4000) {
    return badRequest("Please enter a message (at least 10 characters).");
  }

  // Prefer a company inbox from server env; never fall back to a personal Gmail.
  const configuredInbox = process.env.CONTACT_EMAIL?.trim();
  const destination =
    configuredInbox ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    siteConfig.contactEmail;

  if (/@(gmail|yahoo)\.com$/i.test(destination)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Company inbox is not configured yet. Set CONTACT_EMAIL to your domain mailbox (for example hello@yourdomain.com).",
      },
      { status: 503 }
    );
  }

  // Preview / sample mode until CONTACT_EMAIL is provided and FormSubmit is activated.
  if (
    process.env.CONTACT_MOCK === "1" ||
    process.env.NODE_ENV === "development" ||
    !configuredInbox
  ) {
    console.info("[contact:mock]", {
      to: destination,
      name,
      email,
      subject,
      messageLength: message.length,
    });
    return NextResponse.json({ ok: true, mock: true });
  }

  const form = new FormData();
  form.set("name", name);
  form.set("email", email);
  form.set("_replyto", email);
  form.set("_subject", `[Kaprosys website] ${subject}`);
  form.set("message", message);
  form.set("_template", "table");
  form.set("_captcha", "false");

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${destination}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: form,
      cache: "no-store",
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Contact relay failed", response.status, text.slice(0, 300));
      return NextResponse.json(
        {
          ok: false,
          error: `Unable to deliver right now. Email us at ${destination}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact relay error", error);
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to deliver right now. Email us at ${destination}.`,
      },
      { status: 502 }
    );
  }
}
