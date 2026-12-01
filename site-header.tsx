"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-ink/8 bg-paper/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative flex h-11 w-11 overflow-hidden rounded-lg bg-white p-1 shadow-sm ring-1 ring-ink/8">
            <Image
              src="/images/logo.png"
              alt="Kaprosys Innovations logo"
              width={44}
              height={44}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-semibold tracking-[0.18em] text-ink uppercase">
              Kaprosys
            </span>
            <span className="block text-[11px] tracking-[0.22em] text-ink/45 uppercase">
              Innovations
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) =>
            item.href === "/services" ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href="/services"
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition",
                    pathname.startsWith("/services")
                      ? "text-wine"
                      : "text-ink/70 hover:text-ink"
                  )}
                >
                  Services
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <div
                  className={cn(
                    "absolute left-0 top-full min-w-[240px] origin-top pt-2 transition",
                    servicesOpen
                      ? "pointer-events-auto scale-100 opacity-100"
                      : "pointer-events-none scale-95 opacity-0"
                  )}
                >
                  <div className="overflow-hidden rounded-lg border border-ink/8 bg-white shadow-xl">
                    {siteConfig.services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services#${service.id}`}
                        className="block border-b border-ink/5 px-4 py-3 text-sm text-ink/75 last:border-0 hover:bg-mist hover:text-wine"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition",
                  pathname === item.href
                    ? "text-wine"
                    : "text-ink/70 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild size="sm">
            <Link href="/contact">Talk to us</Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ink/10 bg-white/80 text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-ink/8 bg-paper lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-3 text-base font-medium",
                pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href))
                  ? "bg-mist text-wine"
                  : "text-ink/80"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 grid gap-1 border-t border-ink/8 pt-3">
            {siteConfig.services.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="rounded-md px-3 py-2 text-sm text-ink/60 hover:text-wine"
              >
                {service.title}
              </Link>
            ))}
          </div>
          <Button asChild className="mt-3 w-full">
            <Link href="/contact">Talk to us</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
