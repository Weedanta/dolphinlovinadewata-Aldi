import type { Metadata, MetadataRoute } from "next";
import { featuredPhotos, heroSlides, photos, sharePhotos, storyPhoto } from "@/content/gallery";
import { site } from "@/content/site";
import { stayPhotos } from "@/content/stay";
import type { Catalog, Locale } from "@/content/types";
import { photoAlt } from "@/lib/altText";
import { formatMoney } from "@/lib/currency";
import { getDictionary, locales } from "@/lib/i18n";
import { cheapestRateIdr } from "@/lib/catalog/select";
import { href, routes, type RouteKey } from "@/lib/routes";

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
 * The rupiah figure is read from the catalog rather than written into the
 * dictionary, so a price the operator changes in the admin panel cannot leave
 * a stale number sitting in a search result for months.
 */
function cheapestLabel(catalog: Catalog): string {
  // Rupiah in both languages: rupiah is what is actually charged, and a dollar
  // figure here would be built from a rate this function has no way to await.
  return formatMoney(cheapestRateIdr(catalog), "IDR");
}

/** Fills the {from} placeholder the search and share copy carries. */
export function fillPrice(text: string, catalog: Catalog): string {
  return text.replace("{from}", cheapestLabel(catalog));
}

/** The title as a result and a share show it, brand included. */
export function pageTitle(locale: Locale, key: RouteKey): string {
  return `${getDictionary(locale).meta[key].title} | ${site.name}`;
}

export function pageDescription(locale: Locale, key: RouteKey, catalog: Catalog): string {
  return fillPrice(getDictionary(locale).meta[key].description, catalog);
}

/** The absolute URL, for the sitemap and the structured data, which have no metadataBase. */
export function pageUrl(locale: Locale, key: RouteKey): string {
  return `${site.url}${href(locale, key)}`;
}

/*
  The unprefixed path is real: proxy.ts negotiates a locale for it from the
  visitor's own Accept-Language, which is exactly what x-default is meant to
  point at.
*/
function negotiatedPath(key: RouteKey): string {
  const segment = routes[key];
  return segment ? `/${segment}` : "/";
}

/*
  Only the link hub stays out of the index. It is the address in the Instagram
  bio and on the boat, it repeats what the navigation and the footer already
  link to, and nobody searches for it. Its links are still followed.
*/
function isIndexable(key: RouteKey): boolean {
  return key !== "links";
}

const ogLocale = (locale: Locale) => (locale === "id" ? "id_ID" : "en_GB");

export const shareCardSize = { width: 1200, height: 630 } as const;

/*
  The share card, named rather than inferred.

  app/[locale]/og/[key]/route.ts draws it from the page's own photograph. It is
  pointed at by hand rather than through the opengraph-image file convention,
  which never attached itself to these pages: metadata merges shallowly, so a
  card declared in the locale segment is dropped by every page that writes its
  own openGraph block, and every page does. metadataBase turns the leading
  slash into the absolute URL every crawler requires.
*/
function shareImage(locale: Locale, key: RouteKey) {
  return {
    url: `/${locale}/og/${key}`,
    ...shareCardSize,
    type: "image/jpeg",
    alt: photoAlt(getDictionary(locale), sharePhotos[key].altKey),
  };
}

export function pageMetadata(locale: Locale, key: RouteKey, catalog: Catalog): Metadata {
  const title = pageTitle(locale, key);
  const description = pageDescription(locale, key, catalog);
  const path = href(locale, key);
  const image = shareImage(locale, key);

  return {
    // The layout's title template adds the brand to this one.
    title: getDictionary(locale).meta[key].title,
    description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((other) => [other, href(other, key)])),
        "x-default": negotiatedPath(key),
      },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title,
      description,
      locale: ogLocale(locale),
      alternateLocale: locales.filter((other) => other !== locale).map(ogLocale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(isIndexable(key) ? {} : { robots: { index: false, follow: true } }),
  };
}

/*
  The photographs each page shows, for the image sitemap: the hero
  chapters and the teaser prints on the home page, the portrait beside the
  story on About, the rooms, and the whole gallery on the photos page.
*/
const pagePhotos: Partial<Record<RouteKey, readonly string[]>> = {
  home: [...heroSlides, ...featuredPhotos].map((photo) => photo.src),
  about: [storyPhoto.src],
  stay: stayPhotos.map((photo) => photo.src),
  documentation: photos.map((photo) => photo.src),
};

const priority: Partial<Record<RouteKey, number>> = {
  home: 1,
  booking: 0.9,
  packages: 0.9,
  stay: 0.8,
  documentation: 0.6,
  about: 0.6,
};

/*
  lastModified is the moment the site was built rather than a date written by
  hand. The content lives in content/*.ts, so a change to a price or a policy
  ships as a deploy, and the deploy is the honest timestamp.
*/
const builtAt = new Date();

/**
 * Every indexable page in both languages, each naming its alternates and the
 * photographs it shows. Absolute throughout, because a sitemap has no base URL
 * to resolve a path against.
 */
export function sitemapEntries(): MetadataRoute.Sitemap {
  const keys = (Object.keys(routes) as RouteKey[]).filter(isIndexable);

  return locales.flatMap((locale) =>
    keys.map((key) => {
      const images = pagePhotos[key];
      return {
        url: pageUrl(locale, key),
        lastModified: builtAt,
        changeFrequency: "monthly" as const,
        priority: priority[key],
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map((other) => [other, pageUrl(other, key)])),
            "x-default": `${site.url}${negotiatedPath(key)}`,
          },
        },
        ...(images ? { images: images.map((src) => `${site.url}${src}`) } : {}),
      };
    }),
  );
}
