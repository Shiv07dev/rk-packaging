import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  /**
   * "on-dark": champagne gold logo directly on dark ink/charcoal surfaces.
   * "on-light": charcoal & bronze-gold logo directly on warm ivory surfaces.
   */
  tone?: "on-dark" | "on-light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const HEIGHT_CLASS = {
  sm: "h-8 w-auto",
  md: "h-9 w-auto md:h-[40px]",
  lg: "h-11 w-auto md:h-12",
} as const;

export function BrandMark({
  tone = "on-light",
  size = "md",
  className = "",
}: BrandMarkProps) {
  const src =
    tone === "on-dark"
      ? "/images/brand/rk-logo-gold.png"
      : "/images/brand/rk-logo-dark.png";

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <Image
        src={src}
        alt="RK Packaging"
        width={845}
        height={284}
        priority
        className={`${HEIGHT_CLASS[size]} select-none object-contain transition-opacity duration-300`}
      />
    </span>
  );
}
