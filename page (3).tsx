import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Kaprosys Innovations — a multi-domain technology and operations company based in Bhubaneswar, India.",
};

const pillars = [
  {
    title: "Mission",
    body: "Deliver reliable, scalable solutions that help businesses grow efficiently across technology and operations.",
  },
  {
    title: "Vision",
    body: "Build future-ready ecosystems powered by AI, automation, cloud platforms, and disciplined execution.",
  },
  {
    title: "Approach",
    body: "Combine consulting clarity, engineering depth, and on-ground delivery into one accountable partnership.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-shell pt-28 pb-16 md:pt-36 md:pb-20">
        <Reveal>
          <p className="eyebrow">About</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            Who we are
          </h1>
          <p className="prose-muted mt-5 max-w-2xl text-lg">
            Kaprosys Innovations is a technology-focused organization delivering
            integrated services across IT, cloud, infrastructure, networking,
            AI, and workforce solutions.
          </p>
        </Reveal>
      </section>

      <section className="section-shell pb-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/about.jpg"
              alt="Kaprosys Innovations workplace"
              width={1400}
              height={700}
              className="h-[280px] w-full object-cover md:h-[460px]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
          </div>
        </Reveal>
      </section>

      <section className="section-shell grid gap-10 pb-20 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <Reveal>
          <div className="space-y-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Building modern systems with practical delivery
            </h2>
            <p className="prose-muted">
              We specialize in scalable systems, automation-driven processes, and
              digital ecosystems aligned with real business transformation goals —
              not slideware.
            </p>
            <p className="prose-muted">
              From enterprise software and cloud modernization to networking,
              staffing, and construction support, Kaprosys is structured to
              coordinate multi-domain work under one brand and one accountability model.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <aside className="rounded-[1.5rem] bg-ink px-7 py-8 text-white shadow-soft">
            <p className="text-xs tracking-[0.22em] text-white/45 uppercase">
              Company
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-white/45">Legal name</dt>
                <dd className="mt-1 font-medium">{siteConfig.legalName}</dd>
              </div>
              <div>
                <dt className="text-white/45">Headquarters</dt>
                <dd className="mt-1 font-medium">
                  {siteConfig.address.city}, {siteConfig.address.country}
                </dd>
              </div>
              <div>
                <dt className="text-white/45">Registered office</dt>
                <dd className="mt-1 font-medium leading-relaxed">
                  {siteConfig.address.lines.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="text-white/45">CIN</dt>
                <dd className="mt-1 font-medium">{siteConfig.cin}</dd>
              </div>
            </dl>
          </aside>
        </Reveal>
      </section>

      <section className="border-y border-ink/8 bg-white/55">
        <div className="section-shell grid gap-10 py-20 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 90}>
              <article>
                <p className="text-xs tracking-[0.22em] text-wine uppercase">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="prose-muted mt-3">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell py-20 md:py-24">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] bg-mist px-8 py-10 md:flex-row md:items-center md:px-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                Want to work with Kaprosys?
              </h2>
              <p className="prose-muted mt-2 max-w-xl">
                Reach us on our company contact channel — not a personal inbox.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
