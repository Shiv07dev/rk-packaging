import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedSpecialty } from "@/components/FeaturedSpecialty";
import { SizeScaleSection } from "@/components/SizeScaleSection";
import { CatalogueSection } from "@/components/CatalogueSection";
import { AboutSection } from "@/components/AboutSection";
import { ManufacturingSection } from "@/components/ManufacturingSection";
import { QuoteSection } from "@/components/QuoteSection";
import { SITE_CONFIG } from "@/data/company";

export const metadata: Metadata = {
  title: "RK Packaging — Packaging Box Manufacturer in Rajkot, Gujarat",
  description: SITE_CONFIG.seoDescription,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSpecialty />
      <SizeScaleSection />
      <CatalogueSection />
      <AboutSection />
      <ManufacturingSection />
      <QuoteSection />
    </>
  );
}
