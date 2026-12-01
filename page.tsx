import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kaprosys Innovations for IT, cloud, AI, networking, workforce, and infrastructure engagements.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return (
    <section className="section-shell pt-28 pb-24 md:pt-36">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Let’s talk about your next project
            </h1>
            <p className="prose-muted mt-5 text-lg">
              Share a short brief and we will follow up from our company inbox.
              This website does not route inquiries to personal email accounts.
            </p>

            <div className="mt-10 space-y-6 border-t border-ink/10 pt-8">
              <div>
                <p className="text-xs tracking-[0.2em] text-ink/40 uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="mt-2 inline-block text-lg font-medium text-wine hover:text-wine-deep"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] text-ink/40 uppercase">
                  Office
                </p>
                <p className="prose-muted mt-2">
                  {siteConfig.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] text-ink/40 uppercase">
                  Company
                </p>
                <p className="prose-muted mt-2">
                  {siteConfig.legalName}
                  <br />
                  CIN {siteConfig.cin}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-[1.5rem] border border-ink/8 bg-white/80 p-6 shadow-soft md:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Send a message
            </h2>
            <p className="prose-muted mt-2 mb-6 text-sm">
              Protected with validation and spam filtering. Use a work email so we
              can reply quickly.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
