"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Ruler } from "lucide-react";
import { buildQuoteEnquiryUrl } from "@/lib/whatsapp";

const SIZES = [
  { inches: 6, label: "6 × 6 in", ratio: 0.375 },
  { inches: 8, label: "8 × 8 in", ratio: 0.5 },
  { inches: 10, label: "10 × 10 in", ratio: 0.625 },
  { inches: 12, label: "12 × 12 in", ratio: 0.75 },
  { inches: 14, label: "14 × 14 in", ratio: 0.875 },
  { inches: 16, label: "16 × 16 in", ratio: 1.0 },
];

export function SizeScaleSection() {
  const [active, setActive] = useState(SIZES[3]); // 12×12 default

  const whatsappHref = buildQuoteEnquiryUrl({
    productRequired: "Square Cake Base",
    dimensions: active.label,
    additionalRequirements: "Please confirm available finishes, thickness and pricing.",
  });

  return (
    <section
      aria-labelledby="size-scale-heading"
      className="relative overflow-hidden bg-ink py-20 text-ivory sm:py-28 lg:py-32 paper-grain-dark"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Interactive Nested Squares Scale Visual */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[500px] border border-ivory/10 bg-charcoal/50 p-6 sm:p-10">
              <div className="mb-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ivory/50">
                <span className="inline-flex items-center gap-1.5">
                  <Ruler className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  Relative Scale Diagram
                </span>
                <span className="text-gold">{active.label}</span>
              </div>

              <svg
                viewBox="0 0 360 360"
                role="img"
                aria-label="Proportional comparison of square cake bases from 6 by 6 inches to 16 by 16 inches"
                className="h-[calc(100%-2rem)] w-full"
              >
                {/* Render largest to smallest so smaller squares sit cleanly on top */}
                {[...SIZES].reverse().map((size) => {
                  const side = Math.round(size.ratio * 300);
                  const offset = (360 - side) / 2;
                  const isSelected = size.inches === active.inches;
                  const isSmaller = size.inches < active.inches;

                  return (
                    <g
                      key={size.inches}
                      onClick={() => setActive(size)}
                      onMouseEnter={() => setActive(size)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={offset}
                        y={offset}
                        width={side}
                        height={side}
                        fill={
                          isSelected
                            ? "rgba(190, 159, 122, 0.24)"
                            : isSmaller
                              ? "rgba(246, 242, 236, 0.03)"
                              : "rgba(246, 242, 236, 0.015)"
                        }
                        stroke={isSelected ? "#cfa876" : "rgba(246, 242, 236, 0.22)"}
                        strokeWidth={isSelected ? 2 : 1}
                        style={{
                          transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      />
                      <text
                        x={offset + side - 8}
                        y={offset + 16}
                        textAnchor="end"
                        fill={isSelected ? "#f6f2ec" : "rgba(246, 242, 236, 0.45)"}
                        fontSize="11"
                        fontWeight={isSelected ? "600" : "400"}
                        letterSpacing="0.06em"
                      >
                        {size.inches}&quot;
                      </text>
                    </g>
                  );
                })}
                {/* Center measurement badge */}
                <text
                  x="180"
                  y="176"
                  textAnchor="middle"
                  fill="#be9f7a"
                  fontSize="26"
                  fontWeight="500"
                  letterSpacing="-0.02em"
                >
                  {active.inches} × {active.inches}
                </text>
                <text
                  x="180"
                  y="198"
                  textAnchor="middle"
                  fill="rgba(246, 242, 236, 0.65)"
                  fontSize="11"
                  letterSpacing="0.22em"
                >
                  INCHES
                </text>
              </svg>
            </div>
          </div>

          {/* Right Narrative + Actual Catalogue Thumbnail + Size Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Square Cake Base Range
            </p>
            <h2
              id="size-scale-heading"
              className="mt-4 text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.032em] text-ivory"
            >
              From <span className="font-serif italic text-gold">6 × 6</span> to{" "}
              <span className="font-serif italic text-gold">16 × 16</span> inches
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/72">
              Based on our supplied square cake base catalogue, boards range from 6 × 6 to
              16 × 16 inches, with custom dimensions available depending on order quantity.
            </p>

            {/* Size Buttons */}
            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {SIZES.map((s) => {
                const isSelected = s.inches === active.inches;
                return (
                  <button
                    key={s.inches}
                    type="button"
                    onClick={() => setActive(s)}
                    aria-pressed={isSelected}
                    className={`border px-2 py-3 text-center text-[12px] font-medium tracking-[0.04em] transition-all ${
                      isSelected
                        ? "border-gold bg-gold text-ink"
                        : "border-ivory/15 bg-transparent text-ivory/75 hover:border-gold/60 hover:text-ivory"
                    }`}
                  >
                    {s.inches}×{s.inches}
                  </button>
                );
              })}
            </div>

            {/* Supplied Catalogue Image Reference */}
            <div className="mt-8 flex flex-col gap-5 border-t border-ivory/12 pt-7 sm:flex-row sm:items-center">
              <div className="relative h-24 w-28 shrink-0 overflow-hidden border border-ivory/15 bg-charcoal">
                <Image
                  src="/images/products/gold-square-cake-base-size-catalogue.webp"
                  alt="Supplied company photograph showing nested gold square cake bases"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory">
                  Custom Sizes on Order Quantity
                </p>
                <p className="text-[13px] leading-relaxed text-ivory/65">
                  Need an intermediate square dimension or a specific round diameter? Share
                  your measurements and volume for confirmation.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-bright"
              >
                Enquire for {active.label}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
