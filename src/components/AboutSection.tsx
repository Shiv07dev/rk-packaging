"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone, UserRound } from "lucide-react";
import { SITE_CONFIG } from "@/data/company";

interface AboutSectionProps {
  showLink?: boolean;
}

export function AboutSection({ showLink = true }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-ivory py-20 sm:py-28 lg:py-36 paper-grain"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-kraft-deep">
              03 — Our Story
            </p>
            <h2
              id="about-heading"
              className="mt-4 text-[clamp(2.2rem,4.6vw,4.1rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink"
            >
              Manufacturing packaging in Rajkot since{" "}
              <span className="font-serif font-normal italic text-kraft-deep">
                December 2019
              </span>
              .
            </h2>

            <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-charcoal-muted sm:text-[16px]">
              <p>
                RK Packaging is a packaging box manufacturer based on Gondal Road, Rajkot,
                Gujarat. Built around dependable supply and direct communication, the company
                specializes in cake boxes and cake bases for bakeries, patisseries and
                confectionery businesses.
              </p>
              <p>
                Alongside bakery packaging, RK Packaging serves restaurants, food outlets,
                wholesalers and industrial manufacturers with pizza, sandwich, burger and food
                boxes, as well as corrugated, duplex paper, carton, hardware and bath
                accessories packaging.
              </p>
            </div>

            {/* Key Facts Row */}
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/12 pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal-muted">
                  Established
                </dt>
                <dd className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-ink">
                  Dec 2019
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal-muted">
                  Location
                </dt>
                <dd className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-ink">
                  Rajkot, GJ
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal-muted">
                  Product Lines
                </dt>
                <dd className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-ink">
                  11 Categories
                </dd>
              </div>
            </dl>

            {showLink && (
              <div className="mt-10">
                <Link
                  href="/about"
                  className="editorial-link text-[12px] font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  Read More About RK Packaging
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </motion.div>

          {/* Right Leadership / Contact Placeholders (No invented photos or designations) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6 lg:pt-8"
          >
            <div className="flex items-baseline justify-between border-b border-ink/12 pb-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                Business Contacts
              </h3>
              <span className="text-[11px] text-charcoal-muted">
                Portraits & designations pending
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SITE_CONFIG.contacts.map((person) => (
                <div
                  key={person.name}
                  className="flex flex-col border border-ink/12 bg-ivory-deep/60 p-5"
                >
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-dashed border-ink/18 bg-sand/35 px-4 text-center">
                    <UserRound
                      className="h-10 w-10 text-charcoal-muted/50"
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                    <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal-muted">
                      Portrait Space Reserved
                    </span>
                    <span className="mt-1 text-[11px] text-charcoal-muted/75">
                      Official photo to be supplied
                    </span>
                  </div>

                  <h4 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-ink">
                    {person.name}
                  </h4>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-kraft-deep">
                    {person.roleLabel}
                  </p>
                  <a
                    href={person.phoneHref}
                    className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-charcoal-soft transition-colors hover:text-ink"
                  >
                    <Phone className="h-3.5 w-3.5 text-kraft-deep" aria-hidden="true" />
                    {person.phoneDisplay}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
