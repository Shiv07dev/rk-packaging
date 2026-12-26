import React from "react";
import type { ImageProvenance } from "@/data/products";

interface ProvenanceBadgeProps {
  provenance: ImageProvenance;
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

const LABELS: Record<ImageProvenance, string> = {
  actual: "Actual Photo",
  illustrative: "Illustrative Studio",
  reference: "Reference Image",
};

export function ProvenanceBadge({
  provenance,
  tone = "dark",
  compact = false,
  className = "",
}: ProvenanceBadgeProps) {
  const isActual = provenance === "actual";

  const surface =
    tone === "dark"
      ? "bg-ink/75 text-ivory/90 border-ivory/15 backdrop-blur-md"
      : "bg-ivory/90 text-charcoal border-ink/12 backdrop-blur-md";

  const dotColor = isActual ? "bg-gold" : "bg-ivory/50";
  const lightDotColor = isActual ? "bg-kraft-deep" : "bg-charcoal-muted/60";

  return (
    <span
      className={`inline-flex items-center gap-1.5 border ${surface} ${
        compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[10px]"
      } font-medium uppercase tracking-[0.14em] ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${tone === "dark" ? dotColor : lightDotColor}`}
        aria-hidden="true"
      />
      {LABELS[provenance]}
    </span>
  );
}
