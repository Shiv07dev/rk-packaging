# Claude prompt — Build the official RK Packaging website prototype

You are a senior creative director, product designer, motion designer, Blender 3D artist, full-stack frontend engineer, and technical SEO specialist. Build a genuinely outstanding, production-quality **website prototype for RK Packaging**, a packaging manufacturer in Rajkot, Gujarat, India.

I am sharing a ZIP that contains all the original company assets, a verified-information brief, an asset index, and optional preliminary Blender files. Inspect the files first. Do not invent missing company information. My previous website prototype was too ordinary; I want a substantially better, original, visually striking, memorable website that impresses a real B2B manufacturing client on the first visit.

## Inspiration / benchmark

- Competitor reference: https://patelmanufacturing.com/
- Review the competitor only to understand its product catalogue, information architecture, industry and customer expectations. Do not copy its layout, text, branding, assets or proprietary design.
- Build a **visually distinct brand experience** that feels like a high-end industrial design studio for packaging: cinematic imagery, modern product design, polished motion, carefully composed typography, real B2B utility, and believable 3D.

## Business information (use exactly; see brief for pending facts)

- Name: **RK Packaging**
- Specialization: **Cake Boxes & Cake Bases**
- Established: December 2019
- Business category: Packaging box manufacturer
- Primary contact / WhatsApp: +91 8200290055
- Contact: Bhavya Ratanghaida — +91 8200290055
- Alternate contact: Kunjan Sodha — +91 9033105300
- Factory address: Behind Shiv Hotel, Gondal Road, Khothariya (Kotharia) Solvent, Rajkot, Gujarat, India. Supplied PIN: 360022; verify before public launch (Maps URL resolves to a different PIN, 360001).
- Google Maps: https://maps.app.goo.gl/8yAMxvo79HEvDn6k9?g_st=atm
- Working hours: 8 AM–7 PM, closed Wednesday (AM/PM interpreted from supplied hours; confirm before public launch).
- Email and owner photos/designations: pending. Do not invent or show fake portraits.
- Product families: cake boxes; cake bases/boards; pizza boxes; sandwich boxes; burger boxes (supplied image); food item boxes; hardware boxes; bath accessories boxes; corrugated boxes; duplex paper boxes; carton boxes.
- One supplied image shows square cake bases from 6 × 6 through 16 × 16 inches, with custom size availability depending on order quantity. Avoid applying this to all products or claiming unconfirmed dimensions.

## Critical creative direction (must follow)

Design a **signature experience**, not a generic manufacturing website with a dark hero and six identical cards. The user rejected a previous design because it felt too conventional. Make this a new visual concept.

### Art direction

- Build around the physical material of packaging: kraft board, paper folds, corrugation, structured geometry, metallic gold cake boards, crisp paper edges, real shadows and light.
- Use the furnished logo as the visual identity. The brand palette can be charcoal/blackened olive, natural kraft brown, warm gold, ivory and carefully chosen white. Use high contrast; avoid making everything monotonous beige. Include dark and light sections thoughtfully.
- Typography: distinctive editorial display type paired with an exceptionally readable modern sans-serif; oversized headline but readable across devices; high-end hierarchy and generous spacing.
- Composition: asymmetric intentional layout, striking large-scale product imagery, refined editorial grids, full-width visual moments, purposeful whitespace, consistently aligned spacing. Use tasteful micro-interactions, not gratuitous pills, boxes, gradients or decorative badges.
- The first screen should immediately communicate that RK Packaging manufactures boxes and specializes in cake boxes and bases. One primary CTA: Explore products or Request a quotation. One secondary CTA: Contact/WhatsApp.
- Use original photorealistic 3D product visuals plus the supplied photos. Never pass a generated visualization off as an exact product photo.

### 3D is the main design differentiator

Create a new premium 3D packaging scene in Blender (or write a runnable Blender Python script if Blender cannot actually run). Use real mesh geometry with thickness, paper/cardboard texture, accurate lid/flap construction, different sizes/finishes, realistic material roughness, believable corrugation detail, bevels, soft studio lighting, metallic surfaces, physically plausible contact shadows, and pleasing composition.

Show an elegant arrangement and motion sequence with:
1. A hero cake box with a lid that unfolds/open smoothly, with a gold cake board visible inside.
2. A pizza box, a corrugated carton, and stacked circular/square cake boards that feel like real manufactured products.
3. Optional exploded/paper-fold-to-finished-box motion. Prefer one beautifully executed interactive 3D story over a dozen gimmicks.
4. Branding that accurately represents the company logo, without stretching or changing it. Render it on illustrative box mockups only if useful.
5. Optional drag/orbit and reset controls. Add tasteful camera motion on scroll, slow idle animation (respect reduced motion), and clear user interaction hints. Ensure navigation and readability always take priority.

Export an optimized **GLB/GLTF** from Blender (PBR materials, reasonable polycount, optimized textures and small file size). Save the editable .blend when possible. Create a high-resolution still/WebP poster as a fast fallback, so the website looks excellent even if WebGL is unavailable. Lazy-load the 3D scene only after meaningful content has rendered. Provide a non-WebGL and reduced-motion fallback. Do not use a CSS cube as a substitute or claim Blender was used unless it was actually used.

The supplied optional preliminary .blend / .glb / render may be used to understand the packaging geometry, but it is **not a design reference to copy**. Rebuild/refine it rather than reusing the rejected site's visual approach.

## Website architecture

Use a properly implemented multi-page informational B2B manufacturer site, or a polished single-page prototype plus separate product detail URLs if time constrained. Build real routing and functional interactions, not placeholders.

1. **Home** — signature cinematic 3D hero; brief company positioning; featured specialties (cake boxes/bases); diverse product range; selected actual product examples; short manufacturing preview; quotation CTA.
2. **Products** — filterable, searchable and accessible catalogue: bakery, food packaging, industrial packaging, corrugated cartons, duplex/paper. Separate distinct product categories when possible, with beautiful photos and a sensible layout. Give cake boxes and cake bases maximum prominence.
3. **Product details** — each product has its own SEO-friendly URL, title, real/clearly illustrative images, available confirmed details, related products, and a product-prefilled enquiry CTA. No fake SKU, price, MOQ, GSM, production capacity, delivery coverage or specifications.
4. **About** — December 2019 company history, specialty, manufacturing location, and a well-designed team/contact area. Use names only or initials until owner photos and exact roles are confirmed; do not fabricate titles, founder story or people.
5. **Manufacturing** — display appropriate supplied real machinery/stock images and clearly identify catalogue/reference machine photos if used. Avoid inventing machinery ownership or manufacturing process claims. Make it visually rich and genuine rather than a list of fictional capabilities.
6. **Contact / Request a Quote** — actual primary/alternate phone, WhatsApp, hours, address, interactive links to Google Maps. A working form for name, business/phone, product, size, quantity, optional message. On submission validate and open a properly URL-encoded pre-filled WhatsApp message via https://wa.me/918200290055 ; user sends it themselves. No invented email, backend, fake database or success notice. Add accessible mobile-friendly click-to-call and WhatsApp actions.

Use real navigation, active state, mobile menu, keyboard accessibility, meaningful focus states, labelled fields, form validation, empty states, error/fallback handling, appropriate modal behavior if used, and footer navigation. No inert buttons or fake reviews. No online payment or login; this is a quotation-based B2B company.

## Technology and implementation

Preferred:
- Next.js App Router + TypeScript, Tailwind CSS (or meticulously designed CSS modules).
- React Three Fiber + Drei / Three.js for real GLB 3D, preferably loaded client-side and deferred. If the environment is a different stack, choose a robust supported equivalent, but preserve the 3D and responsiveness.
- Framer Motion or efficient CSS/GSAP for purposeful animations, respecting prefers-reduced-motion and reducing animation on small screens.
- Component architecture with reusable header, footer, product cards, product detail layout, enquiry form, 3D hero, and image gallery.
- Store business information, product data, and asset paths in one editable configuration/data file. Pending fields should be nullable and omitted from the visible UI, not rendered as false facts. Clear comments/documentation for adding owner photos, email and new products.
- Self-host assets where possible. Use img/Next Image with appropriate dimensions, alt text, lazy loading and responsive srcsets. Compress images and 3D textures; avoid making the page unnecessarily heavy. No unnecessary paid services or external asset hotlinks.
- Build with excellent performance, responsive UX at 320/375/390/768/1024/1440px, touch interactions, sensible typographic scaling, scroll behavior, no horizontal overflow, good contrast and real accessibility. Responsive design must be tested, not merely stated.

## SEO requirements (prototype then launch)

The business objective is to generate **new Google search and local Maps leads**. Add sound technical SEO from day one, but keep the approval prototype private or noindex until the business approves it.

- Clean semantic markup, one intentional H1 per page, proper heading order, meaningful copy, descriptive URLs, image alt text, title/descriptions, Open Graph and favicon. Add a sitemap and robots configuration suitable for final launch; prevent indexing of the review prototype.
- Create natural product/location-based page titles and copy: cake box manufacturer in Rajkot, cake base manufacturer in Rajkot, pizza box manufacturer in Rajkot, packaging box manufacturer in Rajkot, corrugated carton box manufacturer in Rajkot, food packaging manufacturer in Rajkot, sandwich/burger box suppliers. No keyword stuffing or claims of being the best/#1.
- Use business/organization structured data only for confirmed information. Do not publish a conflicting postal code or fake reviews/ratings. Make NAP consistent once address/PIN is confirmed. Prepare for Google Search Console, analytics and Google Business Profile connection later. No promised search ranking.
- Domain and commercial hosting selection are pending. Do not buy a domain, deploy publicly or request Gmail/passwords/OTPs.

## Asset rules

- The ZIP's `assets/brand`, `assets/products`, and `assets/machinery` contain all 20 user-supplied images, renamed descriptively but byte-identical to the originals. Use the manifest to understand them; crop or resize display copies carefully without altering real product details.
- There are no genuine pizza/hardware/bath-accessory-specific photos in the provided set. Use clearly labelled representative 3D illustrations or tasteful text-first layouts for these until original photos arrive.
- Catalogue-style machine images may come from suppliers, and their publication rights/actual ownership are not verified. Keep them reference-only unless the business confirms use. Prioritize verified real in-factory photographs.
- Do not add invented customer logos, client counts, testimonials, star ratings, certifications, fake people or statistics.
- Owner photos and actual email address can be supplied later. The site should support them without redesign.

## Quality gate, deliverables and how to proceed

1. Inspect the assets and verify which images actually fit each product. Design a refined visual concept and create new premium 3D hero assets.
2. Implement the complete working prototype. Do not just produce a plan, mockup, walkthrough or generic template. Include real interactions and polished browser-ready code.
3. Run the appropriate build and tests. Review screenshots at desktop and mobile sizes, test navigation, product filtering/details, 3D orbit/fallback, mobile menu and quotation validation. Fix broken assets, wrapping, overlap, missing states and overflow.
4. Deliver the full project source and a working preview URL (or clear run instructions if hosting is unavailable), plus 3D files and a concise README for local setup/deployment and pending edits. No hidden secrets or passwords. Include a final list of limitations and unverified business facts.
5. Treat this as a first-round approval prototype for my brother, with the quality expected of a paid professional website.

**Start building now. Make design quality the highest priority. Think like a world-class creative agency, not a template generator.**
