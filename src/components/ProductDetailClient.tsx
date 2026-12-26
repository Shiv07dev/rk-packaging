"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { ProductMedia } from "@/data/products";
import { ProvenanceBadge } from "./ProvenanceBadge";

interface ProductDetailGalleryProps {
  media: ProductMedia[];
  productName: string;
}

export function ProductDetailGallery({ media, productName }: ProductDetailGalleryProps) {
  const [selected, setSelected] = useState(0);
  const current = media[selected] ?? media[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/40 sm:aspect-[5/4]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute top-4 left-4 z-10">
          <ProvenanceBadge provenance={current.provenance} tone="light" />
        </div>
      </div>

      <p className="text-[13px] leading-relaxed text-charcoal-muted">{current.caption}</p>

      {media.length > 1 && (
        <div
          role="tablist"
          aria-label={`${productName} gallery images`}
          className="grid grid-cols-4 gap-3 sm:grid-cols-6"
        >
          {media.map((item, idx) => {
            const active = idx === selected;
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View image ${idx + 1}: ${item.caption}`}
                onClick={() => setSelected(idx)}
                className={`relative aspect-square overflow-hidden border transition-all ${
                  active
                    ? "border-ink ring-1 ring-ink"
                    : "border-ink/15 opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
