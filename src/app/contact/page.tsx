import React from "react";
import type { Metadata } from "next";
import { QuoteSection } from "@/components/QuoteSection";
import { SITE_CONFIG } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact & Get a Quote — Rajkot",
  description:
    "Contact RK Packaging in Rajkot, Gujarat for cake boxes, cake bases, food packaging, corrugated and carton box quotations. Call +91 82002 90055 or send a structured WhatsApp enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink pt-32 pb-16 text-ivory sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Contact & Enquiries
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,5.5vw,5rem)] font-medium leading-[1.01] tracking-[-0.036em] text-ivory">
            Request a tailored{" "}
            <span className="font-serif font-normal italic text-gold">quotation</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/72 sm:text-[17px]">
            Speak directly with our Rajkot team ({SITE_CONFIG.businessHours.summary}) or
            prepare your structured enquiry below for instant WhatsApp sharing.
          </p>
        </div>
      </section>

      <QuoteSection showIndexNumber={false} />
    </>
  );
}
