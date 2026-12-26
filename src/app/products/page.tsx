import React from "react";
import type { Metadata } from "next";
import { CatalogueSection } from "@/components/CatalogueSection";
import { SizeScaleSection } from "@/components/SizeScaleSection";
import { QuoteSection } from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "Packaging Products Catalogue in Rajkot",
  description:
    "Explore RK Packaging's full product catalogue: cake boxes, cake bases, pizza boxes, sandwich boxes, burger boxes, food packaging, corrugated, duplex paper, carton, hardware and bath accessories boxes in Rajkot.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-ink pt-32 pb-16 text-ivory sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            RK Packaging · Rajkot
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,5.5vw,5rem)] font-medium leading-[1.01] tracking-[-0.036em] text-ivory">
            Packaging built around your{" "}
            <span className="font-serif font-normal italic text-gold">product</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/72 sm:text-[17px]">
            Browse all 11 packaging categories manufactured and supplied by RK Packaging,
            with cake boxes and cake bases at the heart of our range.
          </p>
        </div>
      </section>

      <CatalogueSection compactHeading showIndexNumber={false} />
      <SizeScaleSection />
      <QuoteSection showIndexNumber={false} />
    </>
  );
}
