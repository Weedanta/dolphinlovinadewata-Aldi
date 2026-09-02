import type { Metadata } from "next";
import { packages } from "@/content/packages";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { formatMoney } from "@/lib/currency";
import { getDictionary, locales } from "@/lib/i18n";
import { lowestRate } from "@/lib/pricing";
import { routes, type RouteKey } from "@/lib/routes";

/**
 * One title, one description, one canonical and one Open Graph block per page.
 *
 * This exists because metadata is inherited in the App Router, and the locale
 * layout is the only place that used to declare any. Every inner page was
 * therefore shipping the home page's canonical and the home page's og:url:
 * five routes all telling Google they were /id. A page that sets none of these
 * fields does not fall back to nothing, it falls back to its parent's, which is
 * the trap. So the helper always writes the whole set.
 *
 * The rupiah figure is read from content/packages.ts rather than written into
 * the dictionary, so a price change on the printed sheet cannot leave a stale
 * number sitting in a search result for months.
 */
function cheapestLabel(): string {
  const idr = Math.min(...packages.map((pkg) => lowestRate(pkg.tiers)));
  // Rupiah in both languages: rupiah is what is actually charged, and a dollar
  // figure here would be built from a rate this function has no way to await.
  return formatMoney(idr, "IDR");
}

/*
  The Open Graph card, named rather than inferred.

  app/[locale]/opengraph-image.tsx draws it and Next does route it, but the
  file convention never attached itself to the resolved metadata for these
  pages: the built HTML carried no og:image at all. Pointing at the route by
  hand is one line, it is visible in the code rather than in a convention, and
  it cannot silently stop working again. metadataBase turns the leading slash
  into the absolute URL every crawler requires.
*/
function ogImage(locale: Locale) {
  return {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: `${site.name}, dolphin tour di Pantai Lovina, Bali Utara`,
  };
}

function canonicalPath(locale: Locale, key: RouteKey): string {
  const segment = routes[key];
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

export function pageMetadata(locale: Locale, key: RouteKey): Metadata {
  const dict = getDictionary(locale);
  const entry = dict.meta[key];
  const description = entry.description.replace("{from}", cheapestLabel());
  const path = canonicalPath(locale, key);
  const segment = routes[key];

  return {
    title: entry.title,
    description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(
          locales.map((other) => [other, canonicalPath(other, key)]),
        ),
        // The unprefixed path is real: proxy.ts negotiates a locale for it from
        // the visitor's own Accept-Language, which is exactly what x-default
        // is meant to point at.
        "x-default": segment ? `/${segment}` : "/",
      },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: `${entry.title} | ${site.name}`,
      description,
      locale: locale === "id" ? "id_ID" : "en_GB",
      images: [ogImage(locale)],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | ${site.name}`,
      description,
      images: [ogImage(locale)],
    },
  };
}
