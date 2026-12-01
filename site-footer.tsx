import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/8 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="relative flex h-10 w-10 overflow-hidden rounded-md bg-white p-1">
              <Image
                src="/images/logo.png"
                alt=""
                width={40}
                height={40}
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.18em] uppercase">
                Kaprosys
              </p>
              <p className="text-[11px] tracking-[0.2em] text-white/50 uppercase">
                Innovations
              </p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            {siteConfig.tagline}
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
            Explore
          </p>
          <ul className="space-y-2 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/75 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/downloads/kaprosys-website-latest.zip"
                className="text-white/75 transition hover:text-white"
                download
              >
                Download latest source
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="transition hover:text-white"
              >
                {siteConfig.contactEmail}
              </a>
            </li>
            {siteConfig.address.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <p>CIN {siteConfig.cin}</p>
        </div>
      </div>
    </footer>
  );
}
