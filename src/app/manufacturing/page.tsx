import React from "react";
import type { Metadata } from "next";
import { ManufacturingSection } from "@/components/ManufacturingSection";
import { QuoteSection } from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "Manufacturing & Equipment Gallery",
  description:
    "Explore the industrial equipment and production gallery prepared for RK Packaging, Rajkot. Full-screen viewing for supplied machinery and reference visuals.",
};

export default function ManufacturingPage() {
  return (
    <>
      <div className="bg-ink pt-16 sm:pt-20">
        <ManufacturingSection showLink={false} fullPage />
      </div>
      <QuoteSection showIndexNumber={false} />
    </>
  );
}
