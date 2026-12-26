import type { ImageProvenance } from "./products";

export interface MachineryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  note: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  provenance: ImageProvenance;
}

/**
 * Important accuracy note:
 * Per the company brief and ASSET_INDEX.csv, equipment ownership and permission
 * for catalogue-style reference images must be confirmed before claiming they
 * are RK Packaging's own machinery. Every caption reflects this honestly.
 */
export const MACHINERY_ITEMS: MachineryItem[] = [
  {
    id: "printing-machine",
    title: "Multi-Unit Printing Press",
    category: "Print & Surface",
    caption: "Multi-unit offset printing equipment photographed indoors.",
    note: "Supplied photograph — confirm machine ownership and specifications before final launch.",
    src: "/images/machinery/printing-machine.webp",
    alt: "Multi-unit offset printing machinery photographed indoors",
    width: 1000,
    height: 750,
    provenance: "reference",
  },
  {
    id: "factory-interior",
    title: "Production Floor Overview",
    category: "Facility View",
    caption: "Indoor production hall layout with paper conversion equipment.",
    note: "Supplied photograph — confirm exact facility view before final publication.",
    src: "/images/machinery/factory-interior.webp",
    alt: "Factory interior showing paper packaging machinery and floor layout",
    width: 640,
    height: 480,
    provenance: "reference",
  },
  {
    id: "platen-punch-front",
    title: "Die-Cutting Platen Punch",
    category: "Die-Cutting Reference",
    caption: "Heavy-duty platen punching machine used in packaging carton creasing and cutting.",
    note: "Reference illustration image — pending ownership and usage confirmation.",
    src: "/images/machinery/platen-machine-front-reference.webp",
    alt: "Front view of a platen die-cutting punch machine (reference image)",
    width: 1500,
    height: 1167,
    provenance: "reference",
  },
  {
    id: "stitching-machine",
    title: "Box Stitching Equipment",
    category: "Finishing Reference",
    caption: "Side-profile box stitching unit typical of corrugated carton assembly lines.",
    note: "Reference illustration image — pending ownership and usage confirmation.",
    src: "/images/machinery/stitching-machine-reference.webp",
    alt: "Side view of a box stitching machine (reference image)",
    width: 1200,
    height: 1200,
    provenance: "reference",
  },
  {
    id: "laminating-machine",
    title: "Roller Laminating Unit",
    category: "Surface Lamination",
    caption: "Indoor roller laminating setup photographed on the workshop floor.",
    note: "Supplied photograph — confirm machine function and ownership before final launch.",
    src: "/images/machinery/laminating-machine.webp",
    alt: "Indoor roller laminating machine",
    width: 500,
    height: 375,
    provenance: "reference",
  },
  {
    id: "roller-machine",
    title: "Sheet & Roller Equipment",
    category: "Conversion Reference",
    caption: "Industrial roller machine typically used in board creasing or lamination workflows.",
    note: "Reference illustration image — pending ownership and usage confirmation.",
    src: "/images/machinery/roller-machine-reference.webp",
    alt: "Roller equipment reference photograph",
    width: 550,
    height: 650,
    provenance: "reference",
  },
  {
    id: "platen-punch-side",
    title: "Platen Punch — Side View",
    category: "Die-Cutting Reference",
    caption: "Side elevation showing control panel and mechanical frame of a die-cutting press.",
    note: "Reference illustration image — pending ownership and usage confirmation.",
    src: "/images/machinery/platen-machine-side-reference.webp",
    alt: "Side view of a platen die-cutting machine (reference image)",
    width: 516,
    height: 342,
    provenance: "reference",
  },
];
