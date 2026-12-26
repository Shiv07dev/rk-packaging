export interface ContactPerson {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber?: string;
  roleLabel: string;
}

export const SITE_CONFIG = {
  /**
   * Keep false while this website is a private prototype pending owner approval
   * and final address/PIN/asset ownership confirmation.
   * When ready to launch publicly, flip to true and set production URL below.
   */
  allowSearchIndexing: false,
  siteUrl: "https://rkpackaging.example",
  name: "RK Packaging",
  legalName: "RK Packaging",
  tagline: "Exceptional Packaging. Built for Every Business.",
  shortDescription:
    "RK Packaging manufactures cake boxes, cake bases and paper packaging solutions for businesses in Rajkot, Gujarat.",
  seoDescription:
    "RK Packaging is a packaging box manufacturer in Rajkot, Gujarat, established in December 2019. Specializing in cake boxes, cake bases, food packaging, corrugated, duplex paper and carton boxes.",
  established: "December 2019",
  establishedYear: "2019",
  specialization: "Cake Boxes & Cake Bases",
  city: "Rajkot",
  state: "Gujarat",
  country: "India",
  countryCode: "IN",
  address: {
    line1: "Behind Shiv Hotel, Gondal Road",
    line2: "Khothariya Solvent",
    city: "Rajkot",
    state: "Gujarat",
    postalCode: "360022",
    postalCodeNote: "PIN 360022 supplied by business — confirm before public launch.",
    fullDisplay: "Behind Shiv Hotel, Gondal Road, Khothariya Solvent, Rajkot, Gujarat 360022",
  },
  mapsUrl: "https://maps.app.goo.gl/8yAMxvo79HEvDn6k9?g_st=atm",
  primaryPhoneDisplay: "+91 82002 90055",
  primaryPhoneRaw: "+918200290055",
  primaryPhoneHref: "tel:+918200290055",
  whatsappNumber: "918200290055",
  whatsappHref: "https://wa.me/918200290055",
  email: null as string | null,
  emailPlaceholder: "Official business email — to be added",
  businessHours: {
    days: "Thursday – Tuesday",
    time: "8:00 AM – 7:00 PM",
    weeklyHoliday: "Wednesday",
    summary: "8:00 AM to 7:00 PM · Closed Wednesday",
    confirmationNote: "Working hours based on supplied 8 AM – 7 PM schedule.",
  },
  contacts: [
    {
      name: "Bhavya Ratanghaida",
      phoneDisplay: "+91 82002 90055",
      phoneHref: "tel:+918200290055",
      whatsappNumber: "918200290055",
      roleLabel: "Business Contact",
    },
    {
      name: "Kunjan Sodha",
      phoneDisplay: "+91 90331 05300",
      phoneHref: "tel:+919033105300",
      roleLabel: "Business Contact",
    },
  ] satisfies ContactPerson[],
  seoKeywords: [
    "Packaging box manufacturer in Rajkot",
    "Cake box manufacturer in Rajkot",
    "Cake base manufacturer in Rajkot",
    "Pizza box manufacturer in Rajkot",
    "Corrugated box manufacturer in Rajkot",
    "Paper packaging manufacturer in Rajkot",
    "Carton box manufacturer in Rajkot",
  ],
  socialLinks: [] as { label: string; href: string }[],
} as const;
