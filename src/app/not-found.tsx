import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] flex-col items-center justify-center bg-ivory px-5 pt-28 pb-20 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-kraft-deep">
        Error 404
      </p>
      <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.8rem)] font-medium leading-none tracking-[-0.035em] text-ink">
        Page not <span className="font-serif italic text-kraft-deep">found</span>.
      </h1>
      <p className="mt-5 max-w-md text-[15px] text-charcoal-muted">
        The page you are looking for may have moved or does not exist. Explore our product
        catalogue or return home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-charcoal-soft"
        >
          Back to Home
          <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink hover:border-kraft-deep hover:text-kraft-deep"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
