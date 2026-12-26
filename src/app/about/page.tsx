import React from "react";
import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedSpecialty } from "@/components/FeaturedSpecialty";
import { QuoteSection } from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "About RK Packaging — Rajkot Packaging Manufacturer Since 2019",
  description:
    "Learn about RK Packaging, established in December 2019 on Gondal Road, Rajkot, Gujarat. Specializing in cake boxes, cake bases and paper packaging solutions.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink pt-32 pb-16 text-ivory sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            About Us · Est. December 2019
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,5.5vw,5rem)] font-medium leading-[1.01] tracking-[-0.036em] text-ivory">
            Focused on craft, clarity and{" "}
            <span className="font-serif font-normal italic text-gold">dependable supply</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/72 sm:text-[17px]">
            Based in Rajkot, Gujarat, RK Packaging partners with bakeries, food outlets,
            wholesalers and industrial manufacturers for paper packaging requirements.
          </p>
        </div>
      </section>

      <AboutSection showLink={false} />
      <FeaturedSpecialty />
      <QuoteSection showIndexNumber={false} />
    </>
  );
}
