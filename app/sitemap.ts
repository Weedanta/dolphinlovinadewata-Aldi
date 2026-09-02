import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locales } from "@/lib/i18n";
import { routes, type RouteKey } from "@/lib/routes";

/**
 * Every route, in both languages, each one declaring the other as its
 * alternate so a crawler serves an Indonesian visitor the Indonesian page.
 *
 * lastModified is the moment the site was built rather than a date written by
 * hand. The content lives in content/*.ts, so a change to a price or a policy
 * ships as a deploy, and the deploy is the honest timestamp.
 */
const builtAt = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const keys = Object.keys(routes) as RouteKey[];

  const priority: Record<RouteKey, number> = {
    home: 1,
    booking: 0.9,
    packages: 0.9,
    documentation: 0.6,
    about: 0.6,
    // The link hub is for people arriving from a bio link, not from a search.
    links: 0.3,
  };

  return locales.flatMap((locale) =>
    keys.map((key) => {
      const segment = routes[key];
      const path = segment ? `/${locale}/${segment}` : `/${locale}`;
      return {
        url: `${site.url}${path}`,
        lastModified: builtAt,
        changeFrequency: "monthly" as const,
        priority: priority[key],
        alternates: {
          languages: {
            ...Object.fromEntries(
              locales.map((other) => [
                other,
                `${site.url}${segment ? `/${other}/${segment}` : `/${other}`}`,
              ]),
            ),
            // proxy.ts negotiates a locale for the unprefixed path from the
            // visitor's own Accept-Language, so it is a real destination.
            "x-default": `${site.url}${segment ? `/${segment}` : "/"}`,
          },
        },
      };
    }),
  );
}
