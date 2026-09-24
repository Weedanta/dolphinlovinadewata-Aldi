import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Everything is public and everything may be crawled.
 *
 * /_next/ used to be disallowed here as build output no search should land on.
 * It is also where every script, stylesheet and optimised photograph on the
 * site is served from, and Google renders a page with those before it judges
 * it: a blocked stylesheet reads as a broken, unstyled page, and a blocked
 * /_next/image keeps every photograph out of Google Images. Only the API
 * surface, which serves no page, stays closed.
 *
 * The admin panel is closed too. It is not a page anyone searches for, it sits
 * behind a login, and its own layout also says noindex, so the two agree.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin"],
    },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
