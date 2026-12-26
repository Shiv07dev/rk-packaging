"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SITE_CONFIG } from "@/data/company";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const useDarkSurface = (isHome && !scrolled) || mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ${
          mobileOpen
            ? "border-b border-ivory/10 bg-ink"
            : useDarkSurface
              ? "border-b border-ivory/10 bg-ink/40 backdrop-blur-md"
              : scrolled
                ? "border-b border-ink/10 bg-ivory/94 shadow-[0_1px_0_rgba(23,22,20,0.04),0_10px_30px_rgba(23,22,20,0.045)] backdrop-blur-xl"
                : "border-b border-ink/10 bg-ivory/96 backdrop-blur-xl"
        }`}
      >
        {/* 3-column optical grid keeps nav links mathematically dead-center on desktop */}
        <div
          className={`mx-auto grid max-w-[1440px] grid-cols-[auto_1fr_auto] items-center px-5 transition-[height] duration-300 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12 ${
            scrolled ? "h-[68px]" : "h-[76px]"
          }`}
        >
          {/* Left: Official Seamless RK Packaging Logo */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              aria-label="RK Packaging — Home"
              className="relative z-10 inline-flex shrink-0 items-center transition-opacity duration-200 hover:opacity-80"
            >
              <BrandMark
                tone={useDarkSurface ? "on-dark" : "on-light"}
                size={scrolled ? "sm" : "md"}
              />
            </Link>
          </div>

          {/* Center: Mathematically Centered Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap py-2 text-[13px] font-medium tracking-[0.025em] transition-colors duration-200 ${
                    useDarkSurface
                      ? active
                        ? "text-ivory"
                        : "text-ivory/68 hover:text-ivory"
                      : active
                        ? "text-ink"
                        : "text-charcoal-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className={`absolute inset-x-0 bottom-0.5 h-[1.5px] ${
                        useDarkSurface ? "bg-gold" : "bg-kraft-deep"
                      }`}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Phone + Tailored CTA (Desktop) / Quick Call + Menu (Mobile) */}
          <div className="flex items-center justify-end gap-4 xl:gap-5">
            <div className="hidden items-center gap-5 lg:flex">
              <a
                href={SITE_CONFIG.primaryPhoneHref}
                className={`inline-flex items-center gap-2 whitespace-nowrap text-[12.5px] font-medium tracking-[0.015em] tabular-nums transition-colors duration-200 ${
                  useDarkSurface
                    ? "text-ivory/75 hover:text-gold"
                    : "text-charcoal-soft hover:text-ink"
                }`}
              >
                <Phone
                  className={`h-3.5 w-3.5 ${useDarkSurface ? "text-gold" : "text-kraft-deep"}`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                {SITE_CONFIG.primaryPhoneDisplay}
              </a>

              <span
                aria-hidden="true"
                className={`h-4 w-px ${useDarkSurface ? "bg-ivory/18" : "bg-ink/14"}`}
              />

              <Link
                href="/contact#quote"
                className={`group inline-flex items-center gap-2 whitespace-nowrap px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  useDarkSurface
                    ? "bg-gold text-ink hover:bg-gold-bright"
                    : "bg-ink text-ivory hover:bg-charcoal-soft"
                }`}
              >
                Get a Quote
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Mobile Quick Call + Menu Trigger */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <a
                href={SITE_CONFIG.primaryPhoneHref}
                aria-label={`Call RK Packaging at ${SITE_CONFIG.primaryPhoneDisplay}`}
                className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
                  useDarkSurface ? "text-gold hover:text-gold-bright" : "text-ink hover:text-kraft-deep"
                }`}
              >
                <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className={`inline-flex h-10 w-10 items-center justify-center transition-colors ${
                  useDarkSurface ? "text-ivory hover:text-gold" : "text-ink hover:text-kraft-deep"
                }`}
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-28 pb-10 text-ivory lg:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.045, duration: 0.4 }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-4.5 text-[28px] font-medium tracking-[-0.025em] transition-colors ${
                        active ? "text-gold" : "text-ivory hover:text-gold"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[12px] font-normal tracking-[0.14em] text-ivory/40">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4">
              <Link
                href="/contact#quote"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-gold px-5 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="flex flex-col gap-1 text-[13px] text-ivory/70">
                <a href={SITE_CONFIG.primaryPhoneHref} className="hover:text-gold">
                  {SITE_CONFIG.primaryPhoneDisplay} (Bhavya Ratanghaida)
                </a>
                <a href="tel:+919033105300" className="hover:text-gold">
                  +91 90331 05300 (Kunjan Sodha)
                </a>
                <p className="pt-1 text-[12px] text-ivory/45">
                  {SITE_CONFIG.businessHours.summary} · Rajkot, Gujarat
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
