import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Kaprosys Innovations services across manpower, IT software, cloud, networking, construction, and AI.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-shell pt-28 pb-14 md:pt-36 md:pb-20">
        <Reveal>
          <p className="eyebrow">Services</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            Capabilities across technology and delivery
          </h1>
          <p className="prose-muted mt-5 max-w-2xl text-lg">
            Each practice is designed to stand alone or combine into an integrated
            engagement — software, platforms, people, and infrastructure.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {siteConfig.services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-md border border-ink/10 bg-white/70 px-3 py-2 text-sm text-ink/70 transition hover:border-wine/30 hover:text-wine"
            >
              {service.title}
            </a>
          ))}
        </div>
      </section>

      <section className="section-shell space-y-24 pb-24">
        {siteConfig.services.map((service, index) => {
          const reverse = index % 2 === 1;
          return (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-28 grid items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                <div className={reverse ? "md:order-2" : undefined}>
                  <div className="overflow-hidden rounded-[1.5rem] bg-mist shadow-soft">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={1600}
                      height={1060}
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-[300px] w-full object-cover md:h-[420px]"
                      priority={index === 0}
                    />
                  </div>
                </div>
                <div className={reverse ? "md:order-1" : undefined}>
                  <p className="text-xs tracking-[0.22em] text-ink/35 uppercase">
                    Service 0{index + 1}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="prose-muted mt-4 text-lg">{service.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-ink/75"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="outline" className="mt-8">
                    <Link href="/contact">Discuss this service</Link>
                  </Button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </>
  );
}
