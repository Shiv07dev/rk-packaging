import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { SITE_CONFIG } from "@/data/company";
import { ProductDetailGallery } from "@/components/ProductDetailClient";
import { ProvenanceBadge } from "@/components/ProvenanceBadge";
import { QuoteSection } from "@/components/QuoteSection";
import { buildProductEnquiryUrl } from "@/lib/whatsapp";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: {
      absolute: product.seoTitle,
    },
    description: product.seoDescription,
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      images: [
        {
          url: product.primaryImage.src,
          alt: product.primaryImage.alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const sameA = a.category === product.category ? 0 : 1;
      const sameB = b.category === product.category ? 0 : 1;
      return sameA - sameB || a.priority - b.priority;
    })
    .slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    image: `${SITE_CONFIG.siteUrl}${product.primaryImage.src}`,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        addressCountry: SITE_CONFIG.countryCode,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Top Breadcrumb + Product Hero */}
      <section className="bg-ivory pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 pb-5">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal-soft transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Products
            </Link>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-kraft-deep">
              {product.category}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <ProductDetailGallery media={product.gallery} productName={product.name} />
            </div>

            {/* Product Details */}
            <div className="lg:col-span-5">
              <h1 className="text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.04] tracking-[-0.032em] text-ink">
                {product.name}
              </h1>
              <p className="mt-3 font-serif text-[22px] italic text-kraft-deep">
                {product.tagline}
              </p>
              <p className="mt-6 text-[15px] leading-[1.75] text-charcoal-muted sm:text-[16px]">
                {product.description}
              </p>

              {/* Ideal For */}
              <div className="mt-8 border-t border-ink/12 pt-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                  Suited For
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.idealFor.map((use) => (
                    <span
                      key={use}
                      className="border border-ink/15 bg-ivory-deep/70 px-3 py-1.5 text-[12px] text-charcoal-soft"
                    >
                      {use}
                    </span>
                  ))}
                </div>
              </div>

              {/* Confirmed Notes */}
              <div className="mt-8 border-t border-ink/12 pt-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                  Overview Notes
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-[14px] text-charcoal-muted">
                  {product.confirmedDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-kraft-deep"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What to Share */}
              <div className="mt-8 border-t border-ink/12 pt-6">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-soft">
                  Share For Faster Quotation
                </h2>
                <ul className="mt-3 space-y-1.5 text-[13px] text-charcoal-muted">
                  {product.enquiryPrompts.map((prompt) => (
                    <li key={prompt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-kraft-deep" />
                      <span>{prompt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct CTAs */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildProductEnquiryUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-1 items-center justify-center gap-2 bg-ink px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-charcoal-soft"
                >
                  <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-ink/25 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-kraft-deep hover:text-kraft-deep"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
              </div>
              <p className="mt-3 text-[12px] text-charcoal-muted">
                Specifications, printing options, MOQ and pricing are confirmed directly with
                RK Packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-ink/12 bg-ivory-deep/60 py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/12 pb-8">
            <h2 className="text-[clamp(1.7rem,3vw,2.6rem)] font-medium tracking-[-0.025em] text-ink">
              Related Packaging
            </h2>
            <Link
              href="/products"
              className="editorial-link text-[12px] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              View Full Catalogue
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group flex flex-col border-b border-ink/15 pb-6"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand/40">
                  <Image
                    src={item.primaryImage.src}
                    alt={item.primaryImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3">
                    <ProvenanceBadge
                      provenance={item.primaryImage.provenance}
                      tone="light"
                      compact
                    />
                  </div>
                </div>
                <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-kraft-deep">
                  {item.category}
                </p>
                <h3 className="mt-1.5 text-[20px] font-medium text-ink group-hover:text-kraft-deep">
                  {item.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection defaultProduct={product.name} showIndexNumber={false} />
    </>
  );
}
