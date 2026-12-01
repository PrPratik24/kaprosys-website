import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[70vh] flex-col items-start justify-center pt-28 pb-20">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
        This page is not available
      </h1>
      <p className="prose-muted mt-4 max-w-lg">
        The link may be outdated. Old paths like <code>about.html</code> and{" "}
        <code>services.html</code> now redirect to the new site structure.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
    </section>
  );
}
