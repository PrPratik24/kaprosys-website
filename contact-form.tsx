"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "loading" | "success" | "error";

async function submitViaFormSubmit(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const destination = siteConfig.contactEmail;
  if (/@(gmail|yahoo)\.com$/i.test(destination)) {
    throw new Error(
      "Company inbox is not configured. Set NEXT_PUBLIC_CONTACT_EMAIL to a domain mailbox."
    );
  }

  const form = new FormData();
  form.set("name", payload.name);
  form.set("email", payload.email);
  form.set("_replyto", payload.email);
  form.set("_subject", `[Kaprosys website] ${payload.subject}`);
  form.set("message", payload.message);
  form.set("_template", "table");
  form.set("_captcha", "false");

  const response = await fetch(`https://formsubmit.co/ajax/${destination}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: form,
  });

  if (!response.ok) {
    throw new Error(
      `Unable to deliver right now. Email us at ${destination}.`
    );
  }
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("company_website") || "").trim()) {
      setStatus("success");
      setMessage("Thanks — your message has been received.");
      form.reset();
      return;
    }

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
      company_website: String(data.get("company_website") || "").trim(),
    };

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 404 || response.status === 405) {
        await submitViaFormSubmit(payload);
      } else {
        const body = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        if (!response.ok) {
          throw new Error(
            body.error || "Unable to send your message right now."
          );
        }
      }

      setStatus("success");
      setMessage(
        "Thanks — your message has been received. We will reply shortly."
      );
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : `Something went wrong. Email us directly at ${siteConfig.contactEmail}.`
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-4" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block space-y-2 text-sm font-medium text-ink/80">
          Full name
          <Input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label className="block space-y-2 text-sm font-medium text-ink/80">
          Work email
          <Input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium text-ink/80">
        Subject
        <Input
          name="subject"
          required
          maxLength={160}
          placeholder="Project inquiry"
        />
      </label>

      <label className="block space-y-2 text-sm font-medium text-ink/80">
        Message
        <Textarea
          name="message"
          required
          maxLength={4000}
          placeholder="Tell us about your timeline, scope, and goals."
        />
      </label>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label>
          Company website
          <input
            tabIndex={-1}
            autoComplete="off"
            name="company_website"
            type="text"
          />
        </label>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={status === "loading"}
        className="w-full md:w-auto"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>

      {message ? (
        <p
          role="status"
          className={status === "success" ? "text-sm text-teal" : "text-sm text-wine"}
        >
          {message}
        </p>
      ) : null}

      <p className="text-xs leading-relaxed text-ink/45">
        Messages are delivered to our company inbox ({siteConfig.contactEmail}).
        Personal addresses are not used on this website.
      </p>
    </form>
  );
}
