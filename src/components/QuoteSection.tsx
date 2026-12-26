"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { buildQuoteEnquiryUrl } from "@/lib/whatsapp";

interface QuoteSectionProps {
  defaultProduct?: string;
  showIndexNumber?: boolean;
}

export function QuoteSection({
  defaultProduct = "Cake Boxes",
  showIndexNumber = true,
}: QuoteSectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [productRequired, setProductRequired] = useState(defaultProduct);
  const [quantity, setQuantity] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [copied, setCopied] = useState(false);

  const previewMessage = useMemo(() => {
    const lines = [
      "Hello RK Packaging,",
      "",
      "I would like to request a packaging quotation:",
      `• Name: ${customerName.trim() || "[Your Name]"}`,
      ...(companyName.trim() ? [`• Company: ${companyName.trim()}`] : []),
      `• Mobile: ${mobileNumber.trim() || "[Mobile Number]"}`,
      `• Product: ${productRequired || "[Product Required]"}`,
      ...(quantity.trim() ? [`• Quantity: ${quantity.trim()}`] : []),
      ...(dimensions.trim() ? [`• Dimensions: ${dimensions.trim()}`] : []),
      ...(additionalRequirements.trim()
        ? [`• Requirements: ${additionalRequirements.trim()}`]
        : []),
      "",
      "Please share quotation details. Thank you.",
    ];
    return lines.join("\n");
  }, [
    customerName,
    companyName,
    mobileNumber,
    productRequired,
    quantity,
    dimensions,
    additionalRequirements,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildQuoteEnquiryUrl({
      customerName,
      companyName,
      mobileNumber,
      productRequired,
      quantity,
      dimensions,
      additionalRequirements,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    "w-full border border-ink/18 bg-ivory px-4 py-3 text-[14px] text-ink placeholder:text-charcoal-muted/60 transition-colors focus:border-ink focus:outline-none";

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            {showIndexNumber && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-kraft-deep">
                05 — Contact & Quotation
              </p>
            )}
            <h2
              id="quote-heading"
              className={`${showIndexNumber ? "mt-4" : ""} text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.035em] text-ink`}
            >
              Let&apos;s quote your{" "}
              <span className="font-serif font-normal italic text-kraft-deep">
                packaging run
              </span>
              .
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-charcoal-muted">
              Fill out the enquiry form to generate a structured WhatsApp message directly to
              RK Packaging (+91 82002 90055). You review and send it directly from your
              WhatsApp app.
            </p>

            <div className="mt-10 space-y-6 border-t border-ink/12 pt-8">
              {/* Click-to-call Contacts */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                  Call Directly
                </h3>
                <div className="mt-3 space-y-3">
                  {SITE_CONFIG.contacts.map((person) => (
                    <a
                      key={person.phoneHref}
                      href={person.phoneHref}
                      className="group flex items-center justify-between border border-ink/12 bg-ivory-deep/60 px-4 py-3.5 transition-colors hover:border-ink"
                    >
                      <div>
                        <p className="text-[15px] font-medium text-ink">{person.name}</p>
                        <p className="text-[13px] text-kraft-deep">{person.phoneDisplay}</p>
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center bg-ink text-ivory transition-transform group-hover:scale-105">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Address & Google Maps */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                  Location
                </h3>
                <div className="mt-2.5 flex items-start gap-3 text-[14px] leading-relaxed text-charcoal-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kraft-deep" />
                  <div>
                    <p>{SITE_CONFIG.address.line1}</p>
                    <p>
                      {SITE_CONFIG.address.line2}, {SITE_CONFIG.address.city},{" "}
                      {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                    </p>
                    <a
                      href={SITE_CONFIG.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                  Business Hours
                </h3>
                <div className="mt-2.5 flex items-start gap-3 text-[14px] text-charcoal-muted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-kraft-deep" />
                  <div>
                    <p className="font-medium text-ink">{SITE_CONFIG.businessHours.time}</p>
                    <p>Weekly Holiday: {SITE_CONFIG.businessHours.weeklyHoliday}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Quotation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="border border-ink/12 bg-ivory-deep/65 p-6 sm:p-10"
            >
              <div className="mb-7 flex items-center justify-between border-b border-ink/10 pb-4">
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink">
                  Quotation Enquiry Form
                </h3>
                <span className="text-[11px] text-kraft-deep">Prepares WhatsApp message</span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rajesh Patel"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-company"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Company Name
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Shreeji Bakery"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-mobile"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="quote-mobile"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-product"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Product Required *
                  </label>
                  <select
                    id="quote-product"
                    value={productRequired}
                    onChange={(e) => setProductRequired(e.target.value)}
                    className={inputClass}
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.slug} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Multiple Packaging Products">
                      Multiple Packaging Products
                    </option>
                    <option value="Custom Box Requirement">Custom Box Requirement</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Required Quantity
                  </label>
                  <input
                    id="quote-quantity"
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g. 1,000 pieces / monthly"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-dimensions"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Dimensions
                  </label>
                  <input
                    id="quote-dimensions"
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="e.g. 10 × 10 in or L × W × H"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="quote-notes"
                    className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    placeholder="Finish preference (gold, white, kraft, dark), printing, delivery timing, etc."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Live WhatsApp Message Preview */}
              <div className="mt-6 border border-ink/10 bg-ivory p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted">
                    Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-kraft-deep transition-colors hover:text-ink"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy text
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-[12px] leading-relaxed text-charcoal-soft">
                  {previewMessage}
                </pre>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2.5 bg-ink px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-charcoal-soft sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                  Send Enquiry on WhatsApp
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p className="text-[11px] text-charcoal-muted">
                  Opens WhatsApp chat to {SITE_CONFIG.primaryPhoneDisplay}.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
