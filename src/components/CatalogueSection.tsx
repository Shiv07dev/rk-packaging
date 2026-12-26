"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MessageCircle, Search, X } from "lucide-react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from "@/data/products";
import { ProvenanceBadge } from "./ProvenanceBadge";
import { buildProductEnquiryUrl } from "@/lib/whatsapp";

interface CatalogueSectionProps {
  compactHeading?: boolean;
  showIndexNumber?: boolean;
}

export function CatalogueSection({
  compactHeading = false,
  showIndexNumber = true,
}: CatalogueSectionProps) {
  const [category, setCategory] = useState<ProductCategory>("All");
  const [query, setQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = category === "All" || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.idealFor.some((i) => i.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className="bg-ivory-deep/55 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col gap-6 border-b border-ink/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {showIndexNumber && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-kraft-deep">
                02 — Complete Range
              </p>
            )}
            <h2
              id="catalogue-heading"
              className={`${showIndexNumber ? "mt-4" : ""} ${
                compactHeading
                  ? "text-[clamp(2rem,4vw,3.4rem)]"
                  : "text-[clamp(2.2rem,4.6vw,4.2rem)]"
              } font-medium leading-[1.02] tracking-[-0.035em] text-ink`}
            >
              Product{" "}
              <span className="font-serif font-normal italic text-kraft-deep">Catalogue</span>
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cake, pizza, corrugated..."
              aria-label="Search packaging products"
              className="w-full border border-ink/18 bg-ivory py-3 pr-9 pl-10 text-[14px] text-ink placeholder:text-charcoal-muted/70 focus:border-ink focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-charcoal-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Underline Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-ink/10"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = cat === category;
            const count =
              cat === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`relative pb-3.5 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  active ? "text-ink" : "text-charcoal-muted hover:text-ink"
                }`}
              >
                <span>{cat}</span>
                <span className="ml-1.5 text-[11px] text-kraft-deep">{count}</span>
                {active && (
                  <motion.span
                    layoutId="catalogue-active-tab"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Product Rows Grid — crisp architectural frames with hairline separation */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-[17px] text-charcoal-soft">
              No products match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-kraft-deep underline underline-offset-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, index) => (
                <motion.article
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.035, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col border-b border-ink/15 pb-7"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-sand/45"
                  >
                    <Image
                      src={product.primaryImage.src}
                      alt={product.primaryImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {product.hoverImage && (
                      <Image
                        src={product.hoverImage.src}
                        alt={product.hoverImage.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
                      />
                    )}
                    <div className="absolute top-3 left-3 z-10">
                      <ProvenanceBadge
                        provenance={product.primaryImage.provenance}
                        tone="light"
                        compact
                      />
                    </div>
                  </Link>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-kraft-deep">
                      <span>{product.category}</span>
                      <span className="text-charcoal-muted/70">
                        {String(product.priority).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-2 text-[22px] font-medium leading-[1.18] tracking-[-0.02em] text-ink">
                      <Link
                        href={`/products/${product.slug}`}
                        className="transition-colors group-hover:text-kraft-deep"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-charcoal-muted">
                      {product.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-4">
                        <Link
                          href={`/products/${product.slug}`}
                          className="editorial-link text-[12px] font-semibold uppercase tracking-[0.13em] text-ink"
                        >
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          className="text-[12px] font-medium uppercase tracking-[0.12em] text-charcoal-muted transition-colors hover:text-ink"
                        >
                          Quick View
                        </button>
                      </div>

                      <a
                        href={buildProductEnquiryUrl(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp enquiry for ${product.name}`}
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-kraft-deep transition-colors hover:text-ink"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Quote
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}

        <p className="mt-10 text-[12px] leading-relaxed text-charcoal-muted">
          Note: Pricing, material grades, board GSM, print options and minimum order quantities
          are confirmed directly on enquiry. Images labeled &ldquo;Illustrative Studio&rdquo;
          represent product styling concepts; &ldquo;Actual Photo&rdquo; denotes supplied RK
          Packaging photographs.
        </p>
      </div>

      {/* Accessible Quick-View Drawer */}
      <AnimatePresence>
        {quickViewProduct && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${quickViewProduct.name} quick overview`}
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto bg-ivory text-ink shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-ink/12 px-6 py-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-kraft-deep">
                  {quickViewProduct.category}
                </span>
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(null)}
                  aria-label="Close quick view"
                  className="inline-flex h-9 w-9 items-center justify-center text-ink hover:bg-ivory-deep"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full shrink-0 bg-sand/40">
                <Image
                  src={quickViewProduct.primaryImage.src}
                  alt={quickViewProduct.primaryImage.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 512px"
                  className="object-cover"
                />
                <div className="absolute top-3 left-3">
                  <ProvenanceBadge
                    provenance={quickViewProduct.primaryImage.provenance}
                    tone="light"
                    compact
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="text-[28px] font-medium leading-[1.1] tracking-[-0.025em]">
                  {quickViewProduct.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-charcoal-muted">
                  {quickViewProduct.description}
                </p>

                <div className="mt-6 border-t border-ink/10 pt-5">
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-soft">
                    Helpful Details When Enquiring
                  </h4>
                  <ul className="mt-3 space-y-2 text-[14px] text-charcoal-muted">
                    {quickViewProduct.enquiryPrompts.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kraft-deep" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                  <Link
                    href={`/products/${quickViewProduct.slug}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-ink px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-charcoal-soft"
                  >
                    Full Product Page
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildProductEnquiryUrl(quickViewProduct.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-ink/25 px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink hover:border-kraft-deep hover:text-kraft-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Quote
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
