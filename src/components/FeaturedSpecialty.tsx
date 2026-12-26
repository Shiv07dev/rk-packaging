"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ProvenanceBadge } from "./ProvenanceBadge";
import { buildProductEnquiryUrl } from "@/lib/whatsapp";

const BASE_FINISHES = [
  {
    id: "gold-round",
    label: "Gold Round",
    swatch: "#C6A468",
    shape: "Round",
    note: "Four metallic gold-finish round cake bases — actual company photograph.",
    image: "/images/products/four-gold-round-cake-bases.webp",
    alt: "Four round metallic gold-finish cake bases from RK Packaging",
  },
  {
    id: "multi-finish",
    label: "4 Finishes",
    swatch: "linear-gradient(135deg, #1b1d24 50%, #c6a468 50%)",
    shape: "Round",
    note: "Matte black, dark gold, bright gold and white round finishes — actual photo.",
    image: "/images/products/round-cake-base-colours.webp",
    alt: "Round cake bases in matte black, dark gold, bright gold and white finishes",
  },
  {
    id: "gold-square",
    label: "Gold Square",
    swatch: "#D1B579",
    shape: "Square",
    note: "Single metallic gold-finish square cake board — actual company photograph.",
    image: "/images/products/gold-square-board.webp",
    alt: "Square metallic gold-finish cake board from RK Packaging",
  },
  {
    id: "white-square",
    label: "White Square",
    swatch: "#EFEFED",
    shape: "Square",
    note: "Clean white square cake board — actual company photograph.",
    image: "/images/products/white-square-board.webp",
    alt: "White square cake board from RK Packaging",
  },
  {
    id: "kraft-square",
    label: "Natural Brown",
    swatch: "#A88D73",
    shape: "Square",
    note: "Uncoated natural brown square board — actual company photograph.",
    image: "/images/products/natural-square-board.webp",
    alt: "Uncoated natural brown square cake board from RK Packaging",
  },
  {
    id: "bulk-stock",
    label: "Bulk Bundles",
    swatch: "#8E6F50",
    shape: "Round & Square",
    note: "Bundled stacks of round and square board cutouts in storage — actual photo.",
    image: "/images/products/cake-board-stock.webp",
    alt: "Bundled stacks of round and square cake boards in storage",
  },
];

export function FeaturedSpecialty() {
  const [selectedFinish, setSelectedFinish] = useState(BASE_FINISHES[0]);
  const [boxView, setBoxView] = useState<"actual" | "studio">("actual");

  return (
    <section id="specialty" className="relative bg-ivory py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-ink/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-kraft-deep">
              01 — Core Specialty
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[1.01] tracking-[-0.035em] text-ink">
              Cake Boxes &{" "}
              <span className="font-serif font-normal italic text-kraft-deep">Cake Bases</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-lg text-[15px] leading-relaxed text-charcoal-muted sm:text-[16px]">
              Our primary focus since December 2019. Real company photographs showcase our
              bakery cartons and multi-finish round and square boards crafted for bakeries,
              home bakers and confectionery wholesalers across Rajkot.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Spread 1: Cake Boxes */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 border-b border-ink/12 py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20"
        >
          <div className="lg:col-span-7">
            <div className="group relative aspect-[4/5] w-full overflow-hidden bg-ivory-deep sm:aspect-[5/4] lg:aspect-[6/5]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={boxView}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={
                      boxView === "actual"
                        ? "/images/products/open-white-paper-cake-box.webp"
                        : "/images/studio/cake-boxes-editorial.webp"
                    }
                    alt={
                      boxView === "actual"
                        ? "Actual open plain white paper cake box manufactured by RK Packaging"
                        : "Illustrative editorial studio view of white paperboard cake boxes and gold round base"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 z-10">
                <ProvenanceBadge
                  provenance={boxView === "actual" ? "actual" : "illustrative"}
                  tone="light"
                />
              </div>

              {/* Subtle View Switcher */}
              <div
                role="tablist"
                aria-label="Cake box photograph view"
                className="absolute right-4 bottom-4 z-10 flex border border-ink/15 bg-ivory/95 p-1 backdrop-blur-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={boxView === "actual"}
                  onClick={() => setBoxView("actual")}
                  className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    boxView === "actual"
                      ? "bg-ink text-ivory"
                      : "text-charcoal-muted hover:text-ink"
                  }`}
                >
                  Actual Photo
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={boxView === "studio"}
                  onClick={() => setBoxView("studio")}
                  className={`px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    boxView === "studio"
                      ? "bg-ink text-ivory"
                      : "text-charcoal-muted hover:text-ink"
                  }`}
                >
                  Studio View
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
              Specialty 01 / 02
            </span>
            <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
              Cake Boxes
            </h3>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal-muted">
              Clean folded paper cake boxes crafted for bakeries, patisseries, home bakers and
              dessert retailers. Toggle between our actual white cake box photograph and an
              illustrative editorial presentation.
            </p>

            <ul className="mt-7 space-y-2.5 border-t border-ink/10 pt-6 text-[14px] text-charcoal-soft">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kraft-deep" />
                <span>Clean interlocking side-flap paper construction</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kraft-deep" />
                <span>Custom sizes, finishes and printing discussed per order quantity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kraft-deep" />
                <span>Direct enquiries for bakery and wholesale buyers in Rajkot</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products/cake-boxes"
                className="group inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                View Details
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={buildProductEnquiryUrl("Cake Boxes")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-kraft-deep hover:text-kraft-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Enquire
              </a>
            </div>
          </div>
        </motion.article>

        {/* Asymmetric Editorial Spread 2: Cake Bases & Boards with Interactive Finish Picker */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 pt-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pt-20"
        >
          <div className="order-2 lg:order-1 lg:col-span-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-muted">
              Specialty 02 / 02
            </span>
            <h3 className="mt-3 text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
              Cake Bases & Boards
            </h3>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal-muted">
              Round and square cake boards offered in multiple surface finishes. Every preview
              below is an actual RK Packaging photograph — select a finish to inspect it up close.
            </p>

            {/* Interactive Swatch Selector */}
            <div className="mt-7 border-t border-ink/10 pt-6">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-soft">
                  Inspect Actual Finishes
                </p>
                <span className="text-[12px] text-kraft-deep">{selectedFinish.shape}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {BASE_FINISHES.map((finish) => {
                  const isActive = finish.id === selectedFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 border px-3 py-2 text-[12px] font-medium transition-all ${
                        isActive
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/15 bg-ivory-deep/70 text-charcoal-soft hover:border-ink/40"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-ink/20"
                        style={{ background: finish.swatch }}
                        aria-hidden="true"
                      />
                      {finish.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-charcoal-muted">
                {selectedFinish.note}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products/cake-bases-and-boards"
                className="group inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                Explore All Finishes
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={buildProductEnquiryUrl(`Cake Bases (${selectedFinish.label})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-kraft-deep hover:text-kraft-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Enquire
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="group relative aspect-[4/4] w-full overflow-hidden bg-ivory-deep sm:aspect-[5/4] lg:aspect-[6/5]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedFinish.id}
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={selectedFinish.image}
                    alt={selectedFinish.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 z-10">
                <ProvenanceBadge provenance="actual" tone="light" />
              </div>

              <div className="absolute right-4 bottom-4 z-10 bg-ink/82 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory backdrop-blur-md">
                {selectedFinish.label} · {selectedFinish.shape}
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
