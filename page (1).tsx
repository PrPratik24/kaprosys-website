import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";

const reasons = [
  {
    title: "Multi-domain expertise",
    body: "One partner across IT, cloud, networking, AI, workforce, and infrastructure delivery.",
  },
  {
    title: "Reliable execution",
    body: "Practical delivery models that keep projects moving from discovery through operations.",
  },
  {
    title: "Scalable systems",
    body: "Architectures and staffing approaches designed for growth, not one-off fixes.",
  },
  {
    title: "Future-ready stack",
    body: "Automation and AI capabilities woven into modern cloud and software workstreams.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <HeroSlideshow />
        <div className="section-shell relative flex min-h-[100svh] items-end pb-16 pt-28 md:items-center md:pb-24 md:pt-24">
          <div className="max-w-3xl rounded-2xl bg-ink/35 p-6 text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-[2px] md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-0">
            <p className="mb-5 animate-[fadeUp_0.8s_ease_both] text-xs font-semibold tracking-[0.28em] text-white/80 uppercase drop-shadow">
              Kaprosys Innovations
            </p>
            <h1 className="font-display animate-[fadeUp_0.9s_ease_both] text-5xl leading-[0.95] font-semibold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-6xl md:text-7xl">
              Technology that
              <span className="block text-white">moves the business.</span>
            </h1>
            <p className="mt-6 max-w-xl animate-[fadeUp_1s_ease_both] text-lg leading-relaxed text-white/90 drop-shadow md:text-xl">
              {siteConfig.tagline}
            </p>
            <div className="mt-9 flex animate-[fadeUp_1.1s_ease_both] flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="light">
                <Link href="/services">Explore services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl">
              Services built for modern operations
            </h2>
            <p className="prose-muted mt-4">
              From software and cloud platforms to workforce and site execution,
              Kaprosys connects technology capability with delivery on the ground.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          {siteConfig.services.map((service, index) => (
            <Reveal key={service.id} delay={index * 70}>
              <Link
                href={`/services#${service.id}`}
                className="group block border-t border-ink/10 pt-6 transition hover:border-wine"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.2em] text-ink/35 uppercase">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink transition group-hover:text-wine">
                      {service.title}
                    </h3>
                  </div>
                  <ArrowRight className="mt-1 h-5 w-5 text-ink/25 transition group-hover:translate-x-1 group-hover:text-wine" />
                </div>
                <p className="prose-muted mt-3 max-w-md">{service.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="overflow-hidden border-y border-ink/8 bg-white/60">
        <div className="section-shell grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-wine/15 via-transparent to-teal/10" />
              <Image
                src="/images/about.jpg"
                alt="Kaprosys team collaboration"
                width={900}
                height={700}
                className="h-[420px] w-full rounded-[1.5rem] object-cover shadow-soft md:h-[520px]"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="eyebrow">About Kaprosys</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl">
                A multi-domain partner from Bhubaneswar
              </h2>
              <p className="prose-muted mt-5">
                Kaprosys Innovations helps organizations adopt scalable, modern,
                and future-ready systems through strategic execution, automation,
                and technology integration.
              </p>
              <p className="prose-muted mt-4">
                Our teams work across cloud technologies, DevOps, AI, enterprise
                software, networking, workforce services, and infrastructure
                delivery.
              </p>
              <Button asChild variant="outline" className="mt-8">
                <Link href="/about">
                  Learn more about us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <Image
          src="/images/future.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/75" />
        <div className="section-shell relative py-24 md:py-32">
          <Reveal>
            <div className="max-w-3xl text-white">
              <p className="text-xs font-semibold tracking-[0.24em] text-white/55 uppercase">
                Future vision
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
                Intelligent ecosystems powered by AI, automation, and cloud-first delivery
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
                We help organizations modernize operations, improve efficiency,
                and scale sustainably — without fragmenting technology and execution.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow">Why Kaprosys</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-5xl">
              Built for clarity, delivery, and long-term scale
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 80}>
              <article className="border-l-2 border-wine/30 pl-5">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {reason.title}
                </h3>
                <p className="prose-muted mt-2">{reason.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-ink px-8 py-12 text-white md:px-14 md:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(139,28,74,0.45),transparent_45%)]" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Ready to plan your next initiative?
              </h2>
              <p className="mt-4 text-white/70">
                Tell us what you are building. We will respond from our company inbox
                with next steps.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/contact">
                  Contact Kaprosys
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
