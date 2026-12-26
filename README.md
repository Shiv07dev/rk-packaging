# RK Packaging — Official Website

Premium, responsive packaging manufacturer website built for **RK Packaging** (Rajkot, Gujarat, India).

Designed with an editorial industrial visual system derived from the official RK Packaging logo (`#474640` warm charcoal taupe, `#be9f7a` muted metallic champagne gold, warm ivory `#f6f2ec`, and natural kraft `#9c7954`).

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, static generation for all product pages)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Typography:** `Plus Jakarta Sans` + `Instrument Serif` (loaded via `next/font/google`)
- **Motion:** Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Icons:** Lucide React
- **Image Pipeline:** Sharp (non-destructive cropping & WebP conversion from `/assets`)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Re-run image optimization & cropping from original /assets
npm run optimize-images

# 3. Run development server
npm run dev

# 4. Run typecheck + production build
npx tsc --noEmit
npm run build
npm run start
```

Open `http://localhost:3000` in your browser.

---

## Project Structure

```
├── assets/                   # Preserved original company photos & logo (untouched)
├── public/images/
│   ├── brand/                # Web-optimized logo, transparent cutout & icon
│   ├── products/             # Smart-cropped, timestamp/watermark-free product photos
│   ├── machinery/            # Web-optimized equipment & reference photographs
│   └── studio/               # Illustrative editorial studio photography
├── scripts/
│   └── prepare-assets.mjs    # Non-destructive cropping & optimization script
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Flagship landing experience
│   │   ├── products/page.tsx        # Searchable & filterable catalogue
│   │   ├── products/[slug]/page.tsx # 11 statically generated product detail pages
│   │   ├── about/page.tsx           # Company journey & contact leadership slots
│   │   ├── manufacturing/page.tsx   # Industrial gallery with full-screen lightbox
│   │   ├── contact/page.tsx         # Direct contact & WhatsApp quotation studio
│   │   ├── sitemap.ts               # Dynamic XML sitemap
│   │   └── robots.ts                # Launch-safe robots.txt (noindex by default)
│   ├── components/                  # Modular UI sections & accessible overlays
│   ├── data/
│   │   ├── company.ts        # Centralized business NAP, contacts, hours & launch flag
│   │   ├── products.ts       # All 11 product categories, galleries & SEO metadata
│   │   └── machinery.ts      # Equipment gallery metadata & provenance notes
│   └── lib/
│       └── whatsapp.ts       # Structured WhatsApp message builders
```

---

## Pre-Launch Verification Checklist (Before Making Public)

1. **Search Indexing Flag:** Update `allowSearchIndexing` to `true` and set the real domain in `siteUrl` inside `src/data/company.ts`. Also remove or adjust the `X-Robots-Tag` header in `next.config.ts`.
2. **PIN Code Confirmation:** Verify whether the official factory address uses PIN `360022` or `360001` (Maps link displayed `360001` during review).
3. **Business Hours Confirmation:** Confirm `8:00 AM – 7:00 PM` (closed Wednesdays).
4. **Email & Leadership Assets:** Add official business email, owner photographs, and verified designations in `src/data/company.ts` and `src/components/AboutSection.tsx`.
5. **Machinery Ownership & Rights:** Confirm ownership/usage rights for the machinery photos and reference images in `src/data/machinery.ts` before removing the pending confirmation notes.
6. **Illustrative Studio Visuals:** Replace any studio visuals labeled `"Illustrative Studio"` with newly photographed RK Packaging product shots once available.
7. **Google Business Profile & Search Console:** Connect the live verified domain after deployment.

---

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Leave Framework Preset as **Next.js** (build command `npm run build`, output `.next`).
4. Deploy. All 11 product pages, metadata, `sitemap.xml`, and `robots.txt` build automatically.
5. Keep `allowSearchIndexing: false` until the owners approve final publication.

---

## Asset Provenance & Honesty Policy

Every image displayed across the website carries an understated provenance badge:
- **Actual Photo:** Real company photograph preserved from `/assets` and cropped for web presentation (timestamps, watermarks and background clutter removed while keeping originals intact).
- **Illustrative Studio:** Editorial studio concept photography used to elevate visual storytelling where no studio-grade real photo was supplied.
- **Reference Image:** Supplied machinery/equipment image pending final ownership and usage confirmation.
