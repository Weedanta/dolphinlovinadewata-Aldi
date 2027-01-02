import { photos, sharePhotos } from "@/content/gallery";
import { site } from "@/content/site";
import { stayFacilities, stayPhotos, stayRoomCount } from "@/content/stay";
import type { Catalog, Locale, TourPackage } from "@/content/types";
import { photoAlt } from "./altText";
import { rateRangeIdr } from "./catalog/select";
import { pickText } from "./catalog/text";
import { formatMoney } from "./currency";
import { getDictionary, type Dictionary } from "./i18n";
import { bookingHref, navLabel, type RouteKey } from "./routes";
import { pageDescription, pageTitle, pageUrl } from "./seo";

type Node = Record<string, unknown>;

/*
  The ids that tie a page's graph together. The business and the website are
  the same thing on every page and in both languages, so theirs hang off the
  origin; a page's own nodes hang off its canonical URL.
*/
const businessId = `${site.url}/#business`;
const websiteId = `${site.url}/#website`;

const absolute = (src: string) => `${site.url}${src}`;
const ref = (id: string) => ({ "@id": id });

/** The spread of every per-person rate on the price list. */
function priceRange(catalog: Catalog): string {
  const { low, high } = rateRangeIdr(catalog);
  return `${formatMoney(low, "IDR")}–${formatMoney(high, "IDR")}`;
}

/*
  The operator. schema.org has no tour operator type, and TravelAgency is the
  LocalBusiness subtype that sells trips.

  There is deliberately no aggregateRating. The reviews on this site are copied
  from Google Maps, and Google's review snippet rules forbid marking up ratings
  collected on another site, which risks a manual action against the whole
  domain. A business rating itself is never shown with stars anyway; the
  Google Business Profile is where those stars already count.
*/
function business(locale: Locale, dict: Dictionary, catalog: Catalog): Node {
  return {
    "@type": "TravelAgency",
    "@id": businessId,
    name: site.name,
    alternateName: site.shortName,
    description: dict.footer.tagline,
    url: pageUrl(locale, "home"),
    logo: {
      "@type": "ImageObject",
      url: absolute("/brand/logo-mark.png"),
      width: 360,
      height: 360,
    },
    image: [sharePhotos.home.src, sharePhotos.about.src, sharePhotos.packages.src].map(absolute),
    telephone: `+${site.whatsappNumber}`,
    priceRange: priceRange(catalog),
    currenciesAccepted: "IDR",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lovina",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    hasMap: site.meetingPointMapsUrl,
    areaServed: { "@type": "Place", name: "Lovina, Buleleng, Bali" },
    knowsLanguage: ["id", "en"],
    sameAs: [site.instagramUrl, site.tiktokUrl],
  };
}

function website(): Node {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/`,
    name: site.name,
    alternateName: site.shortName,
    inLanguage: ["id", "en"],
    publisher: ref(businessId),
  };
}

/* What each route is, in schema.org's words. */
const pageTypes: Record<RouteKey, string> = {
  home: "WebPage",
  about: "AboutPage",
  packages: "WebPage",
  stay: "WebPage",
  documentation: "ImageGallery",
  booking: "WebPage",
  links: "WebPage",
};

function webPage(locale: Locale, dict: Dictionary, key: RouteKey, catalog: Catalog): Node {
  const url = pageUrl(locale, key);
  const node: Node = {
    "@type": pageTypes[key],
    "@id": `${url}#webpage`,
    url,
    name: pageTitle(locale, key),
    description: pageDescription(locale, key, catalog),
    inLanguage: locale,
    isPartOf: ref(websiteId),
    about: ref(businessId),
  };

  if (key !== "home") node.breadcrumb = ref(`${url}#breadcrumb`);

  // The photos page is the gallery, so it names every photograph it shows.
  if (key === "documentation") {
    node.associatedMedia = photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: absolute(photo.src),
      width: photo.width,
      height: photo.height,
      caption: photoAlt(dict, photo.altKey),
      copyrightHolder: ref(businessId),
    }));
  }

  return node;
}

/* Google draws this as the trail above a result, in place of the bare URL. */
function breadcrumb(locale: Locale, dict: Dictionary, key: RouteKey): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl(locale, key)}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: navLabel(dict, "home"), item: pageUrl(locale, "home") },
      { "@type": "ListItem", position: 2, name: navLabel(dict, key), item: pageUrl(locale, key) },
    ],
  };
}

/*
  A package, priced per person in rupiah. One rate gets a plain Offer. A banded
  package gets an AggregateOffer from its cheapest band to its dearest, which is
  the honest summary of a table where the row you land in depends on how many
  of you come.

  Two packages can share a name ("Dolphin Watching & Sunrise" is sold on both
  boats), so the boat is part of every name.
*/
function trip(locale: Locale, dict: Dictionary, pkg: TourPackage): Node {
  const rates = pkg.tiers.map((tier) => tier.pricePerPersonIdr);
  const low = Math.min(...rates);
  const high = Math.max(...rates);
  const terms = {
    priceCurrency: "IDR",
    availability: "https://schema.org/InStock",
    url: `${site.url}${bookingHref(locale, pkg.id)}`,
  };
  const boat = pkg.boat === "sharing" ? dict.packages.sharingTab : dict.packages.privateTab;

  return {
    "@type": "TouristTrip",
    "@id": `${site.url}/#trip-${pkg.id}`,
    name: `${pickText(pkg.name, locale)} (${boat})`,
    description: pickText(pkg.blurb, locale),
    provider: ref(businessId),
    offers:
      low === high
        ? { "@type": "Offer", price: low, ...terms }
        : { "@type": "AggregateOffer", lowPrice: low, highPrice: high, offerCount: rates.length, ...terms },
  };
}

/*
  The rooms. They carry no rate, because the client quotes it in the chat, so
  there is no priceRange or offer here to go stale.
*/
function lodging(locale: Locale, dict: Dictionary): Node {
  const url = pageUrl(locale, "stay");
  return {
    "@type": "LodgingBusiness",
    "@id": `${url}#lodging`,
    name: `${dict.nav.stay} ${site.name}`,
    description: dict.stay.lede,
    url,
    image: stayPhotos.map((photo) => absolute(photo.src)),
    telephone: `+${site.whatsappNumber}`,
    numberOfRooms: stayRoomCount,
    amenityFeature: stayFacilities.map((item) => ({
      "@type": "LocationFeatureSpecification",
      name: dict.stay.facilities[item.id as keyof typeof dict.stay.facilities].title,
      value: true,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lovina",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    hasMap: site.meetingPointMapsUrl,
    parentOrganization: ref(businessId),
  };
}

/**
 * One JSON-LD graph per page, built from the same content the page renders.
 *
 * Every page carries the website and the business, so whichever page a crawler
 * lands on first, it learns who runs the site and how to reach them. Inner
 * pages add their breadcrumb. The trips are listed where the packages are
 * shown: the home page and the packages page.
 */
export function pageStructuredData(locale: Locale, key: RouteKey, catalog: Catalog): Node {
  const dict = getDictionary(locale);
  const graph: Node[] = [website(), business(locale, dict, catalog), webPage(locale, dict, key, catalog)];

  if (key !== "home") graph.push(breadcrumb(locale, dict, key));
  if (key === "home" || key === "packages") {
    graph.push(...catalog.packages.map((pkg) => trip(locale, dict, pkg)));
  }

  if (key === "stay") graph.push(lodging(locale, dict));

  return { "@context": "https://schema.org", "@graph": graph };
}

/*
  JSON.stringify leaves "<" alone, so a string holding "</script>" would end the
  script element early and whatever followed would be read as markup. Written
  as < it is the same character to any JSON parser.
*/
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
