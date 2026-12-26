import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/company";
import { PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/products", "/about", "/manufacturing", "/contact"].map(
    (route) => ({
      url: `${SITE_CONFIG.siteUrl}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/products" ? 0.9 : 0.8,
    })
  );

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${SITE_CONFIG.siteUrl}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: product.featured ? 0.9 : 0.75,
  }));

  return [...staticRoutes, ...productRoutes];
}
