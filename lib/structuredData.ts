import { packages } from "@/content/packages";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import type { Dictionary } from "./i18n";
import { lowestRate } from "./pricing";

/** A TouristTrip description built from the same data the pages render. */
export function tourStructuredData(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: site.name,
    description: dict.hero.lede,
    url: `${site.url}/${locale}`,
    touristType: dict.packages.title,
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lovina, Buleleng",
        addressRegion: "Bali",
        addressCountry: "ID",
      },
      telephone: `+${site.whatsappNumber}`,
      sameAs: [site.instagramUrl, site.tiktokUrl, site.googleReviewsUrl],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: site.reviewRating,
        reviewCount: site.reviewCount,
      },
    },
    offers: packages.map((pkg) => ({
      "@type": "Offer",
      name: dict.packageNames[pkg.id as keyof typeof dict.packageNames],
      price: lowestRate(pkg.tiers),
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      url: `${site.url}/${locale}/package`,
    })),
  };
}
