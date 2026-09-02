import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Everything is public and everything may be indexed. The only paths worth
 * keeping a crawler out of are Next's own build output and the image
 * optimizer, which serve nothing a search result should ever land on.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/_next/", "/api/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
