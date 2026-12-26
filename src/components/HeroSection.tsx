"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/company";
import { ProvenanceBadge } from "./ProvenanceBadge";

export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink text-ivory"
    >
      {/* Full-bleed Studio Visual */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/studio/hero-packaging.webp"
            alt="Illustrative dark studio composition showing a white paperboard cake box with stacked round and square metallic gold cake bases and kraft board"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] sm:object-[68%_center] lg:object-center"
          />
        </motion.div>

        {/* Directional dark readability scrim keeping right-side product visual crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/68 to-ink/18 md:from-ink/88 md:via-ink/50 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/35"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pt-28 pb-10 sm:px-8 sm:pt-32 lg:justify-center lg:px-12 lg:py-24">
        <div className="max-w-[720px]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
              Rajkot, Gujarat · Est. {SITE_CONFIG.established}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.5rem,6.8vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.038em] text-ivory"
          >
            Exceptional Packaging.
            <span className="mt-1 block font-serif text-[1.06em] font-normal italic tracking-[-0.02em] text-gold">
              Built for Every Business.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[500px] text-[15px] leading-relaxed text-ivory/78 sm:text-[17px]"
          >
            RK Packaging manufactures cake boxes, cake bases and paper packaging solutions
            for businesses in Rajkot.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-2.5 bg-gold px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:bg-gold-bright"
            >
              Explore Products
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <Link
              href="/contact#quote"
              className="group inline-flex items-center justify-center gap-2.5 border border-ivory/30 bg-ink/30 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hairline Metadata Bar */}
      <div className="relative z-10 border-t border-ivory/12 bg-ink/45 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-ivory/65">
            <span>
              Specialty: <strong className="font-semibold text-ivory">Cake Boxes & Bases</strong>
            </span>
            <span className="hidden h-3 w-px bg-ivory/20 sm:inline-block" aria-hidden="true" />
            <span className="hidden sm:inline">Food · Corrugated · Duplex · Cartons</span>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <ProvenanceBadge provenance="illustrative" tone="dark" compact />
            <a
              href="#specialty"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-bright"
            >
              Scroll
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
