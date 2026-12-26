export type ProductCategory =
  | "All"
  | "Core Specialty"
  | "Food Packaging"
  | "Corrugated & Cartons"
  | "Industrial & Retail";

export type ImageProvenance = "actual" | "illustrative" | "reference";

export interface ProductMedia {
  src: string;
  alt: string;
  caption: string;
  provenance: ImageProvenance;
  aspect?: "square" | "portrait" | "landscape";
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, "All">;
  featured: boolean;
  priority: number;
  tagline: string;
  summary: string;
  description: string;
  idealFor: string[];
  confirmedDetails: string[];
  enquiryPrompts: string[];
  primaryImage: ProductMedia;
  hoverImage?: ProductMedia;
  gallery: ProductMedia[];
  seoTitle: string;
  seoDescription: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Core Specialty",
  "Food Packaging",
  "Corrugated & Cartons",
  "Industrial & Retail",
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "cake-boxes",
    name: "Cake Boxes",
    shortName: "Cake Boxes",
    category: "Core Specialty",
    featured: true,
    priority: 1,
    tagline: "Core manufacturing specialty for bakeries and patisseries.",
    summary:
      "Clean, structured paper cake boxes designed for bakeries, patisseries, home bakers and dessert brands across Rajkot.",
    description:
      "Cake boxes are a core specialization of RK Packaging. Designed to hold cakes neatly in transit and presentation, boxes can be discussed in custom dimensions, finishes and print requirements suited to your order quantity.",
    idealFor: ["Bakeries", "Patisseries", "Home Bakers", "Dessert Parlours", "Wholesale Distributors"],
    confirmedDetails: [
      "Core specialization of RK Packaging since December 2019",
      "Clean folded paper construction shown in actual company photo",
      "Custom sizes, printing and finishes discussed per order quantity",
    ],
    enquiryPrompts: [
      "Preferred box dimensions (length × width × height)",
      "Window or solid lid preference",
      "Plain white, kraft or printed finish",
      "Estimated order quantity",
    ],
    primaryImage: {
      src: "/images/products/open-white-paper-cake-box.webp",
      alt: "Open white paper cake box manufactured by RK Packaging in Rajkot",
      caption: "Open plain white paper cake box — actual RK Packaging photograph.",
      provenance: "actual",
      aspect: "portrait",
    },
    hoverImage: {
      src: "/images/studio/cake-boxes-editorial.webp",
      alt: "Illustrative editorial studio view of white paperboard cake boxes and gold cake base",
      caption: "Illustrative studio presentation of white bakery cake boxes.",
      provenance: "illustrative",
      aspect: "portrait",
    },
    gallery: [
      {
        src: "/images/products/open-white-paper-cake-box.webp",
        alt: "Open white paper cake box showing interlocking side flaps",
        caption: "Open white paper cake box showing folded interior structure.",
        provenance: "actual",
        aspect: "portrait",
      },
      {
        src: "/images/studio/cake-boxes-editorial.webp",
        alt: "Illustrative studio composition of white cake boxes paired with a gold cake board",
        caption: "Illustrative editorial presentation — for visual styling reference only.",
        provenance: "illustrative",
        aspect: "portrait",
      },
    ],
    seoTitle: "Cake Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "RK Packaging manufactures paper cake boxes for bakeries, patisseries and wholesale buyers in Rajkot, Gujarat. Request custom sizes and quantities on WhatsApp.",
  },
  {
    slug: "cake-bases-and-boards",
    name: "Cake Bases & Cake Boards",
    shortName: "Cake Bases",
    category: "Core Specialty",
    featured: true,
    priority: 2,
    tagline: "Round & square formats in metallic gold, white, brown & dark finishes.",
    summary:
      "Round and square cake bases and cake boards available in multiple finishes, including standard square sizes from 6 × 6 to 16 × 16 inches.",
    description:
      "Alongside cake boxes, cake bases and cake boards form the centerpiece of RK Packaging's output. Available in round and square profiles with metallic gold, dark gold, matte black, crisp white and uncoated brown finishes. The supplied square cake base catalogue notes sizes from 6 × 6 inches up to 16 × 16 inches, with custom sizing available depending on order quantity.",
    idealFor: ["Bakeries", "Cake Artists", "Confectionery Wholesalers", "Hotel Kitchens", "Catering Services"],
    confirmedDetails: [
      "Round and square shapes photographed from company stock",
      "Finishes shown: bright gold, dark gold, white, matte black and natural brown",
      "Square size catalogue lists 6 × 6 to 16 × 16 inches",
      "Custom sizing available depending on order quantity",
    ],
    enquiryPrompts: [
      "Shape required (round or square)",
      "Size or diameter (e.g. 6 × 6 to 16 × 16 in, or custom)",
      "Surface finish (gold, dark gold, white, dark or uncoated brown)",
      "Bundle or total quantity",
    ],
    primaryImage: {
      src: "/images/products/four-gold-round-cake-bases.webp",
      alt: "Four round metallic gold cake bases from RK Packaging",
      caption: "Round metallic gold-finish cake bases — actual RK Packaging photograph.",
      provenance: "actual",
      aspect: "portrait",
    },
    hoverImage: {
      src: "/images/products/round-cake-base-colours.webp",
      alt: "Round cake bases in four finishes: matte black, dark gold, bright gold and white",
      caption: "Four round board finishes: matte black, dark gold, gold and white.",
      provenance: "actual",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/products/four-gold-round-cake-bases.webp",
        alt: "Four round gold foil laminated cake bases",
        caption: "Round metallic gold-finish cake bases.",
        provenance: "actual",
        aspect: "portrait",
      },
      {
        src: "/images/products/round-cake-base-colours.webp",
        alt: "Round cake bases in matte black, dark gold, bright gold and white",
        caption: "Multiple round finishes: dark, antique gold, bright gold and white.",
        provenance: "actual",
        aspect: "landscape",
      },
      {
        src: "/images/products/gold-square-board.webp",
        alt: "Single square metallic gold cake base board",
        caption: "Square metallic gold-finish cake board.",
        provenance: "actual",
        aspect: "square",
      },
      {
        src: "/images/products/white-square-board.webp",
        alt: "Single crisp white square cake board",
        caption: "Clean white square cake board.",
        provenance: "actual",
        aspect: "square",
      },
      {
        src: "/images/products/natural-square-board.webp",
        alt: "Single uncoated natural brown square board",
        caption: "Uncoated natural brown square board.",
        provenance: "actual",
        aspect: "square",
      },
      {
        src: "/images/products/single-gold-round-cake-base.webp",
        alt: "Single round metallic gold cake base",
        caption: "Single round gold-finish cake base close-up.",
        provenance: "actual",
        aspect: "portrait",
      },
      {
        src: "/images/products/cake-board-stock.webp",
        alt: "Bundled stacks of round and square cake board cutouts in storage",
        caption: "Bundled stacks of square and round board cutouts in storage.",
        provenance: "actual",
        aspect: "portrait",
      },
      {
        src: "/images/products/gold-square-cake-base-size-catalogue.webp",
        alt: "Nested square gold cake bases spanning 6x6 to 16x16 inches",
        caption: "Square size range shown in company catalogue: 6 × 6 to 16 × 16 inches.",
        provenance: "actual",
        aspect: "square",
      },
    ],
    seoTitle: "Cake Base & Cake Board Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Round and square cake bases and cake boards in gold, white, dark and natural finishes from RK Packaging, Rajkot. Square sizes 6×6 to 16×16 inches and custom sizes.",
  },
  {
    slug: "pizza-boxes",
    name: "Pizza Boxes",
    shortName: "Pizza Boxes",
    category: "Food Packaging",
    featured: false,
    priority: 3,
    tagline: "Structured corrugated boxes built for pizzerias and delivery kitchens.",
    summary:
      "Folding pizza boxes designed for pizzerias, cafes, cloud kitchens and takeaway food outlets seeking dependable box supply in Rajkot.",
    description:
      "RK Packaging supplies pizza boxes for dine-out, takeaway and delivery food businesses. Share your required pizza diameter, plain or custom-printed preference and estimated volume to receive a tailored quotation.",
    idealFor: ["Pizzerias", "Cafes", "Cloud Kitchens", "Quick-Service Restaurants"],
    confirmedDetails: [
      "Part of RK Packaging's food packaging product line",
      "Available in plain or printed formats — confirm specifics with the team",
      "Custom sizing and print artwork discussed on quotation",
    ],
    enquiryPrompts: [
      "Pizza box size (e.g. inches square)",
      "Plain kraft, white top or printed",
      "Estimated monthly or one-time quantity",
    ],
    primaryImage: {
      src: "/images/studio/pizza-box-studio.webp",
      alt: "Illustrative studio photograph of natural kraft corrugated pizza boxes",
      caption: "Illustrative studio visual — request actual samples directly from RK Packaging.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/studio/pizza-box-studio.webp",
        alt: "Illustrative stack of unbranded kraft corrugated pizza boxes",
        caption: "Illustrative studio visual representing corrugated pizza packaging.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Pizza Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Pizza boxes for pizzerias, cloud kitchens and restaurants in Rajkot, Gujarat. Enquire with RK Packaging for sizes, print options and quotation.",
  },
  {
    slug: "sandwich-boxes",
    name: "Sandwich Boxes",
    shortName: "Sandwich Boxes",
    category: "Food Packaging",
    featured: false,
    priority: 4,
    tagline: "Printed and plain takeaway cartons for cafes and sandwich shops.",
    summary:
      "Compact folding sandwich boxes suited to cafes, fast-food outlets, snack bars and catering trays.",
    description:
      "Designed for crisp counter presentation and convenient takeaway handling, sandwich boxes can be supplied in clean folding formats. The photograph shows an example printed fresh sandwich carton produced in the business portfolio.",
    idealFor: ["Sandwich Outlets", "Cafes", "Bakery Counters", "Catering Kitchens"],
    confirmedDetails: [
      "Actual printed sandwich box photographed from company samples",
      "Confirm available stock prints, custom printing and dimensions on enquiry",
    ],
    enquiryPrompts: [
      "Required box dimensions",
      "Stock printed or custom branded",
      "Order quantity",
    ],
    primaryImage: {
      src: "/images/products/printed-sandwich-box.webp",
      alt: "Printed fresh sandwich box from RK Packaging",
      caption: "Printed sandwich box — cropped from actual RK Packaging sample photograph.",
      provenance: "actual",
      aspect: "landscape",
    },
    hoverImage: {
      src: "/images/studio/food-packaging-studio.webp",
      alt: "Illustrative studio view of minimalist food takeaway boxes",
      caption: "Illustrative studio presentation of takeaway food cartons.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/products/printed-sandwich-box.webp",
        alt: "Printed sandwich box sample showing top and side graphics",
        caption: "Printed sandwich box — actual company sample photo.",
        provenance: "actual",
        aspect: "landscape",
      },
      {
        src: "/images/studio/food-packaging-studio.webp",
        alt: "Illustrative minimalist food packaging boxes",
        caption: "Illustrative studio view of paperboard food boxes.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Sandwich Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Printed and plain sandwich boxes for cafes and takeaway businesses in Rajkot, Gujarat. Request a custom quote from RK Packaging.",
  },
  {
    slug: "burger-boxes",
    name: "Burger Boxes",
    shortName: "Burger Boxes",
    category: "Food Packaging",
    featured: false,
    priority: 5,
    tagline: "Takeaway burger cartons with vibrant custom or ready print.",
    summary:
      "Sturdy folding burger packaging boxes tailored for quick-service restaurants, food trucks and delivery brands.",
    description:
      "Burger boxes are crafted for convenient packing and lively shelf or delivery presentation. Actual company sample imagery displays a full-colour printed burger box; discuss custom sizing and artwork directly with our team.",
    idealFor: ["Burger Joints", "QSR Chains", "Food Trucks", "Cloud Kitchens"],
    confirmedDetails: [
      "Actual printed burger box photographed from company samples",
      "Confirm available finishes, dimensions and print lead times on enquiry",
    ],
    enquiryPrompts: [
      "Single, jumbo or meal-style box size",
      "Ready print or custom brand print",
      "Quantity required",
    ],
    primaryImage: {
      src: "/images/products/printed-burger-box.webp",
      alt: "Printed burger packaging box from RK Packaging",
      caption: "Printed burger box — cropped from actual RK Packaging sample photograph.",
      provenance: "actual",
      aspect: "square",
    },
    hoverImage: {
      src: "/images/studio/food-packaging-studio.webp",
      alt: "Illustrative studio view of unbranded takeaway food packaging boxes",
      caption: "Illustrative studio presentation of burger and food cartons.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/products/printed-burger-box.webp",
        alt: "Printed burger box showing full-colour lid and side panel",
        caption: "Printed burger box — actual company sample photo.",
        provenance: "actual",
        aspect: "square",
      },
      {
        src: "/images/studio/food-packaging-studio.webp",
        alt: "Illustrative food packaging boxes studio view",
        caption: "Illustrative studio view of kraft and white food packaging boxes.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Burger Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Folding burger packaging boxes for restaurants, food trucks and cloud kitchens in Rajkot. Contact RK Packaging for samples and quotations.",
  },
  {
    slug: "food-packaging-boxes",
    name: "Food Packaging Boxes",
    shortName: "Food Packaging",
    category: "Food Packaging",
    featured: false,
    priority: 6,
    tagline: "Custom paperboard boxes for snacks, sweets, bakery and takeaway items.",
    summary:
      "A broad range of paperboard food item packaging boxes for sweet shops, bakeries, snack makers and takeaway brands.",
    description:
      "Beyond dedicated cake, pizza, sandwich and burger formats, RK Packaging manufactures general food item packaging boxes. Share your product type, packing dimensions and desired look to discuss suitable box styles.",
    idealFor: ["Sweet & Farsan Shops", "Snack Brands", "Takeaway Outlets", "Food Caterers"],
    confirmedDetails: [
      "Confirmed product line supplied to food businesses in Rajkot",
      "Material grades and food-contact requirements confirmed directly before order",
    ],
    enquiryPrompts: [
      "Type of food item being packed",
      "Approximate internal dimensions",
      "Plain or printed exterior",
      "Quantity required",
    ],
    primaryImage: {
      src: "/images/studio/food-packaging-studio.webp",
      alt: "Illustrative studio arrangement of kraft and white takeaway food packaging boxes",
      caption: "Illustrative studio visual — request actual product samples on enquiry.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/studio/food-packaging-studio.webp",
        alt: "Illustrative minimalist food packaging cartons",
        caption: "Illustrative studio visual representing paperboard food item boxes.",
        provenance: "illustrative",
        aspect: "landscape",
      },
      {
        src: "/images/products/open-white-paper-cake-box.webp",
        alt: "Open white paper box from RK Packaging",
        caption: "Actual plain white folded paper carton from company photographs.",
        provenance: "actual",
        aspect: "portrait",
      },
    ],
    seoTitle: "Food Packaging Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Paperboard food item packaging boxes for snacks, bakery, sweets and takeaway outlets in Rajkot, Gujarat. Request a quote from RK Packaging.",
  },
  {
    slug: "corrugated-boxes",
    name: "Corrugated Boxes",
    shortName: "Corrugated Boxes",
    category: "Corrugated & Cartons",
    featured: false,
    priority: 7,
    tagline: "Protective fluted boxes for shipping, warehousing and bulk transport.",
    summary:
      "Corrugated packaging boxes engineered for dependable storage, transit protection and wholesale dispatch.",
    description:
      "RK Packaging manufactures corrugated boxes including white-exterior and natural kraft brown-interior constructions as photographed from company samples. Share your product weight, packing dimensions and order volume to confirm suitable construction details.",
    idealFor: ["E-Commerce Sellers", "Wholesalers", "Manufacturers", "Industrial Dispatch"],
    confirmedDetails: [
      "Actual open white-exterior, brown-interior corrugated carton photographed",
      "Specific ply, GSM, flute type and strength specs confirmed per enquiry",
    ],
    enquiryPrompts: [
      "Box dimensions (L × W × H)",
      "Approximate packed weight",
      "White-top or kraft brown exterior",
      "Order quantity",
    ],
    primaryImage: {
      src: "/images/products/open-corrugated-carton.webp",
      alt: "Open white-exterior brown-interior corrugated carton from RK Packaging",
      caption: "Open corrugated carton — cropped from actual RK Packaging photograph.",
      provenance: "actual",
      aspect: "portrait",
    },
    hoverImage: {
      src: "/images/studio/corrugated-cartons-studio.webp",
      alt: "Illustrative studio stack of kraft and white-top corrugated cartons",
      caption: "Illustrative studio view of corrugated shipping boxes.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/products/open-corrugated-carton.webp",
        alt: "Open white-exterior corrugated carton showing kraft interior flutes",
        caption: "Open white-exterior, brown-interior corrugated carton.",
        provenance: "actual",
        aspect: "portrait",
      },
      {
        src: "/images/studio/corrugated-cartons-studio.webp",
        alt: "Illustrative architectural stack of corrugated boxes",
        caption: "Illustrative studio visual of kraft and white-top corrugated cartons.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Corrugated Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Custom corrugated packaging boxes in kraft and white-top finishes manufactured in Rajkot, Gujarat by RK Packaging. Request dimensions and quotes directly.",
  },
  {
    slug: "duplex-paper-boxes",
    name: "Duplex Paper Boxes",
    shortName: "Duplex Boxes",
    category: "Corrugated & Cartons",
    featured: false,
    priority: 8,
    tagline: "Smooth printable paperboard cartons for sharp retail shelf presence.",
    summary:
      "Structured duplex paper boxes suitable for consumer goods, retail items, food packs and industrial accessories.",
    description:
      "Duplex paper boxes combine crisp die-cut folds with clean printable surfaces for retail-ready packaging. Contact RK Packaging with your box style, board expectations and artwork goals to discuss feasible production options.",
    idealFor: ["Consumer Goods Brands", "Retail Packaging", "FMCG Distributors", "Local Manufacturers"],
    confirmedDetails: [
      "Confirmed product line offered by RK Packaging",
      "Paperboard GSM, coating, printing and lamination confirmed directly on enquiry",
    ],
    enquiryPrompts: [
      "Product packed inside the box",
      "Dimensions and tuck/lid style",
      "Print and finish requirements",
      "Quantity required",
    ],
    primaryImage: {
      src: "/images/studio/industrial-duplex-boxes-studio.webp",
      alt: "Illustrative studio photograph of minimalist duplex paperboard folding cartons",
      caption: "Illustrative studio visual representing duplex paperboard cartons.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/studio/industrial-duplex-boxes-studio.webp",
        alt: "Illustrative architectural composition of matte duplex folding cartons",
        caption: "Illustrative studio visual — request physical board samples from RK Packaging.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Duplex Paper Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Custom duplex paperboard folding boxes for retail and industrial brands in Rajkot, Gujarat. Enquire with RK Packaging for specifications and quotations.",
  },
  {
    slug: "carton-boxes",
    name: "Carton Boxes",
    shortName: "Carton Boxes",
    category: "Corrugated & Cartons",
    featured: false,
    priority: 9,
    tagline: "Reliable outer and master cartons for bulk trade and logistics.",
    summary:
      "Sturdy carton boxes for packing finished goods, wholesale consignments and everyday industrial distribution.",
    description:
      "Whether packing light retail items or stacked master consignments, RK Packaging manufactures carton boxes tailored to the dimensions and quantities your business orders regularly.",
    idealFor: ["Factory Dispatch", "Wholesalers", "Retail Chains", "Logistics Partners"],
    confirmedDetails: [
      "Confirmed product category supplied from Rajkot",
      "Custom sizing and material construction confirmed directly on enquiry",
    ],
    enquiryPrompts: [
      "Internal dimensions (L × W × H)",
      "Single unit or master shipper use",
      "Estimated batch quantity",
    ],
    primaryImage: {
      src: "/images/studio/corrugated-cartons-studio.webp",
      alt: "Illustrative studio stack of kraft brown and white-top carton boxes",
      caption: "Illustrative studio visual representing master and outer cartons.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    hoverImage: {
      src: "/images/products/open-corrugated-carton.webp",
      alt: "Open white-exterior corrugated carton from RK Packaging",
      caption: "Actual open corrugated carton photographed by RK Packaging.",
      provenance: "actual",
      aspect: "portrait",
    },
    gallery: [
      {
        src: "/images/studio/corrugated-cartons-studio.webp",
        alt: "Illustrative studio stack of corrugated carton boxes",
        caption: "Illustrative studio visual of carton packaging formats.",
        provenance: "illustrative",
        aspect: "landscape",
      },
      {
        src: "/images/products/open-corrugated-carton.webp",
        alt: "Actual open corrugated carton from RK Packaging",
        caption: "Actual company sample photograph of open white-top carton.",
        provenance: "actual",
        aspect: "portrait",
      },
    ],
    seoTitle: "Carton Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Dependable outer and master carton boxes manufactured in Rajkot, Gujarat by RK Packaging. Get custom sizing and bulk quotations via WhatsApp.",
  },
  {
    slug: "hardware-packaging-boxes",
    name: "Hardware Packaging Boxes",
    shortName: "Hardware Boxes",
    category: "Industrial & Retail",
    featured: false,
    priority: 10,
    tagline: "Purpose-built cartons for Rajkot's thriving hardware & engineering sector.",
    summary:
      "Protective, neatly structured packaging boxes tailored for architectural hardware, fittings, fasteners and metal components.",
    description:
      "Serving Rajkot's established manufacturing and hardware ecosystem, RK Packaging produces hardware packaging boxes designed around weight, shelf display and secure stacking. Confirm board thickness, insert needs and print style directly with our team.",
    idealFor: ["Architectural Hardware", "Door & Cabinet Fittings", "Fastener Makers", "Engineering Exporters"],
    confirmedDetails: [
      "Confirmed specialty product category offered by RK Packaging",
      "Load requirements, box style and printing confirmed directly with the team",
    ],
    enquiryPrompts: [
      "Hardware item and approximate weight per box",
      "Box dimensions and orientation",
      "Printed branding or plain box",
      "Order quantity",
    ],
    primaryImage: {
      src: "/images/studio/industrial-duplex-boxes-studio.webp",
      alt: "Illustrative studio view of structured dark charcoal and kraft packaging cartons",
      caption: "Illustrative studio visual representing industrial hardware packaging.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/studio/industrial-duplex-boxes-studio.webp",
        alt: "Illustrative studio composition of rigid-look folding cartons",
        caption: "Illustrative studio visual — request custom samples directly from RK Packaging.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Hardware Packaging Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Structured hardware and fittings packaging boxes in Rajkot, Gujarat. Contact RK Packaging for custom sizes, printing and wholesale quotations.",
  },
  {
    slug: "bath-accessories-packaging-boxes",
    name: "Bath Accessories Packaging Boxes",
    shortName: "Bath Accessories",
    category: "Industrial & Retail",
    featured: false,
    priority: 11,
    tagline: "Clean, retail-ready cartons for sanitaryware and bath fittings brands.",
    summary:
      "Structured packaging boxes crafted for bath fittings, faucets, dispensers, towel hardware and sanitary accessories.",
    description:
      "Present bath accessories cleanly across showroom shelves and dealer networks. RK Packaging works directly with manufacturers and wholesalers to quote custom box sizes, finishes and carton configurations.",
    idealFor: ["Bath Fitting Brands", "Sanitaryware Dealers", "Home Improvement Retailers", "Export Suppliers"],
    confirmedDetails: [
      "Confirmed product line offered by RK Packaging",
      "Structural style, finish and printing details confirmed on enquiry",
    ],
    enquiryPrompts: [
      "Bath accessory type and unit dimensions",
      "Individual display box or outer carton",
      "Finish or print artwork requirements",
      "Required quantity",
    ],
    primaryImage: {
      src: "/images/studio/industrial-duplex-boxes-studio.webp",
      alt: "Illustrative studio view of minimal matte white, kraft and charcoal retail cartons",
      caption: "Illustrative studio visual representing bath accessories packaging.",
      provenance: "illustrative",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "/images/studio/industrial-duplex-boxes-studio.webp",
        alt: "Illustrative architectural folding cartons for retail presentation",
        caption: "Illustrative studio visual — request custom samples directly from RK Packaging.",
        provenance: "illustrative",
        aspect: "landscape",
      },
    ],
    seoTitle: "Bath Accessories Packaging Box Manufacturer in Rajkot | RK Packaging",
    seoDescription:
      "Custom packaging boxes for bath accessories and sanitary fittings in Rajkot, Gujarat. Reach out to RK Packaging for tailored box quotations.",
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((product) => product.featured);

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const SQUARE_BASE_SIZES = [
  "6 × 6 in",
  "8 × 8 in",
  "10 × 10 in",
  "12 × 12 in",
  "14 × 14 in",
  "16 × 16 in",
];
