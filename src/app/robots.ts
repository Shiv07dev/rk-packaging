import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  if (!SITE_CONFIG.allowSearchIndexing) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_CONFIG.siteUrl}/sitemap.xml`,
  };
}
