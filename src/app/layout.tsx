import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/company";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MotionProvider } from "@/components/MotionProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#171513",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "RK Packaging — Packaging Box Manufacturer in Rajkot, Gujarat",
    template: "%s | RK Packaging",
  },
  description: SITE_CONFIG.seoDescription,
  keywords: [...SITE_CONFIG.seoKeywords],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  robots: SITE_CONFIG.allowSearchIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, noarchive: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    title: "RK Packaging — Cake Boxes, Cake Bases & Packaging Manufacturer in Rajkot",
    description: SITE_CONFIG.seoDescription,
    images: [
      {
        url: "/images/studio/hero-packaging.webp",
        width: 1920,
        height: 1080,
        alt: "RK Packaging — cake boxes, cake bases and paper packaging solutions in Rajkot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RK Packaging — Packaging Box Manufacturer in Rajkot",
    description: SITE_CONFIG.shortDescription,
    images: ["/images/studio/hero-packaging.webp"],
  },
  icons: {
    icon: "/images/brand/rk-icon.png",
    apple: "/images/brand/rk-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.seoDescription,
    foundingDate: "2019-12",
    telephone: SITE_CONFIG.primaryPhoneRaw,
    url: SITE_CONFIG.siteUrl,
    hasMap: SITE_CONFIG.mapsUrl,
    image: `${SITE_CONFIG.siteUrl}/images/studio/hero-packaging.webp`,
    logo: `${SITE_CONFIG.siteUrl}/images/brand/rk-packaging-logo.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}`,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.countryCode,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Thursday", "Friday", "Saturday", "Sunday", "Monday", "Tuesday"],
        opens: "08:00",
        closes: "19:00",
      },
    ],
    contactPoint: SITE_CONFIG.contacts.map((c) => ({
      "@type": "ContactPoint",
      telephone: c.phoneDisplay.replace(/\s+/g, ""),
      contactType: "sales",
      name: c.name,
      areaServed: "IN",
    })),
    areaServed: {
      "@type": "City",
      name: "Rajkot",
    },
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen bg-ivory font-sans text-ink antialiased selection:bg-gold selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <MotionProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
