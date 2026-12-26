import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Clock } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_CONFIG } from "@/data/company";
import { PRODUCTS } from "@/data/products";

export function SiteFooter() {
  const coreLinks = PRODUCTS.slice(0, 6);
  const moreLinks = PRODUCTS.slice(6);

  return (
    <footer className="relative overflow-hidden bg-ink text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        {/* Top CTA Bar */}
        <div className="flex flex-col gap-8 border-b border-ivory/12 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Start a Packaging Enquiry
            </p>
            <h2 className="mt-4 text-[clamp(2.1rem,4.5vw,4.1rem)] font-medium leading-[1.03] tracking-[-0.03em] text-ivory">
              Ready to discuss your{" "}
              <span className="font-serif font-normal italic text-gold">next order</span>?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact#quote"
              className="group inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-bright"
            >
              Request a Quotation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-ivory/25 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <BrandMark tone="on-dark" size="lg" />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ivory/68">
              Packaging box manufacturer in Rajkot, Gujarat, established in{" "}
              {SITE_CONFIG.established}. Specializing in cake boxes and cake bases, alongside
              food, corrugated, duplex paper and carton packaging.
            </p>
            <div className="mt-6 space-y-2.5 text-[13px] text-ivory/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {SITE_CONFIG.address.fullDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{SITE_CONFIG.businessHours.summary}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {SITE_CONFIG.contacts.map((c) => (
                    <a key={c.phoneHref} href={c.phoneHref} className="hover:text-gold">
                      {c.phoneDisplay} — {c.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-ivory/72">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Manufacturing", href: "/manufacturing" },
                { label: "Contact & Quote", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="editorial-link hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Core & Food Packaging
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-ivory/72">
              {coreLinks.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="editorial-link hover:text-ivory">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Cartons & Industrial
            </h3>
            <ul className="mt-5 space-y-3 text-[14px] text-ivory/72">
              {moreLinks.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="editorial-link hover:text-ivory">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized Subtle Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden border-t border-ivory/10 pt-8"
        >
          <p className="text-center text-[clamp(3.2rem,13.5vw,12rem)] font-semibold leading-[0.86] tracking-[-0.05em] text-ivory/[0.045]">
            RK PACKAGING
          </p>
        </div>

        {/* Legal & Prototype Note */}
        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-[12px] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Established{" "}
            {SITE_CONFIG.established}. {SITE_CONFIG.city}, {SITE_CONFIG.state}.
          </p>
          {!SITE_CONFIG.allowSearchIndexing && (
            <p className="text-gold/75">
              Private review preview · Search indexing paused pending owner approval
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
