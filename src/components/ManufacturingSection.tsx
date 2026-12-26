"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { MACHINERY_ITEMS } from "@/data/machinery";
import { ProvenanceBadge } from "./ProvenanceBadge";

interface ManufacturingSectionProps {
  showLink?: boolean;
  fullPage?: boolean;
}

export function ManufacturingSection({
  showLink = true,
  fullPage = false,
}: ManufacturingSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = MACHINERY_ITEMS;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="manufacturing"
      aria-labelledby="manufacturing-heading"
      className="relative bg-ink py-20 text-ivory sm:py-28 lg:py-32 paper-grain-dark"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b border-ivory/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              {fullPage ? "Production & Equipment" : "04 — Manufacturing Gallery"}
            </p>
            {fullPage ? (
              <h1
                id="manufacturing-heading"
                className="mt-4 text-[clamp(2.4rem,5.5vw,5rem)] font-medium leading-[1.01] tracking-[-0.036em] text-ivory"
              >
                Equipment &{" "}
                <span className="font-serif font-normal italic text-gold">Production</span> View
              </h1>
            ) : (
              <h2
                id="manufacturing-heading"
                className="mt-4 text-[clamp(2.2rem,4.6vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ivory"
              >
                Equipment &{" "}
                <span className="font-serif font-normal italic text-gold">Production</span> View
              </h2>
            )}
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-lg text-[14px] leading-relaxed text-ivory/70 sm:text-[15px]">
              An industrial look at supplied printing, laminating, die-cutting and box
              stitching visuals. Click any image to inspect full-screen. Ownership and
              usage rights for reference equipment images remain pending final company
              confirmation.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                  ? "lg:col-span-5"
                  : idx === 2
                    ? "lg:col-span-4"
                    : idx === 3
                      ? "lg:col-span-4"
                      : idx === 4
                        ? "lg:col-span-4"
                        : "lg:col-span-6";

            const aspectClass =
              idx === 0 || idx === 1
                ? "aspect-[4/3]"
                : idx === 5 || idx === 6
                  ? "aspect-[16/10]"
                  : "aspect-[4/3]";

            // Light cutout catalogue images look best framed on a clean warm-ivory plinth
            const isLightCutout =
              item.id === "platen-punch-front" ||
              item.id === "stitching-machine" ||
              item.id === "roller-machine";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: Math.min(idx * 0.05, 0.25) }}
                aria-label={`Open full-screen view: ${item.title}`}
                className={`group relative flex flex-col border border-ivory/10 bg-charcoal/55 text-left transition-colors hover:border-gold/50 ${spanClass}`}
              >
                <div
                  className={`relative ${aspectClass} w-full overflow-hidden ${
                    isLightCutout ? "bg-ivory-deep p-6" : "bg-ink"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                    className={`${
                      isLightCutout ? "object-contain p-5" : "object-cover"
                    } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />

                  <div className="absolute top-3 left-3 z-10">
                    <ProvenanceBadge
                      provenance="reference"
                      tone={isLightCutout ? "light" : "dark"}
                      compact
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center bg-ink/80 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 text-[18px] font-medium tracking-[-0.015em] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ivory/62">
                      {item.caption}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-ivory/8 pt-3 text-[11px] text-ivory/45">
                    {item.note}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {showLink && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/12 pt-8">
            <p className="max-w-xl text-[12px] text-ivory/55">
              Important: None of the reference visuals above are claimed as verified factory
              machinery until confirmed directly by RK Packaging prior to public launch.
            </p>
            <Link
              href="/manufacturing"
              className="editorial-link text-[12px] font-semibold uppercase tracking-[0.14em] text-gold hover:text-gold-bright"
            >
              Open Dedicated Gallery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-ink/96 p-4 backdrop-blur-md sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-ivory/12 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  {activeIndex + 1} / {items.length} · {activeItem.category}
                </p>
                <h3 className="mt-1 text-[20px] font-medium text-ivory">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Center Image */}
            <div className="relative mx-auto my-6 flex h-[60vh] w-full max-w-5xl items-center justify-center sm:h-[68vh]">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length))
                }
                aria-label="Previous image"
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/20 bg-ink/70 text-ivory transition-colors hover:border-gold hover:text-gold sm:-left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative h-full w-full max-w-4xl">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i === null ? null : (i + 1) % items.length))}
                aria-label="Next image"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center border border-ivory/20 bg-ink/70 text-ivory transition-colors hover:border-gold hover:text-gold sm:-right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Footer Caption */}
            <div className="flex flex-col gap-2 border-t border-ivory/12 pt-4 text-[13px] text-ivory/72 sm:flex-row sm:items-center sm:justify-between">
              <p>{activeItem.caption}</p>
              <p className="text-[12px] text-gold/85">{activeItem.note}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
