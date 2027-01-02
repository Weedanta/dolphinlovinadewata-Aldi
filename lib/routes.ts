import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

export const routes = {
  home: "",
  about: "about",
  packages: "package",
  stay: "penginapan",
  documentation: "documentation",
  booking: "booking",
  links: "links",
} as const;

export type RouteKey = keyof typeof routes;

export function href(locale: Locale, key: RouteKey): string {
  const segment = routes[key];
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

/**
 * The booking page, opened on a package the reader has already chosen.
 *
 * The id travels in the query rather than the path so booking stays one route,
 * and so a link carrying a package we have stopped selling degrades to the
 * ordinary booking page instead of a 404.
 */
export function bookingHref(locale: Locale, packageId?: string): string {
  const base = href(locale, "booking");
  return packageId ? `${base}?package=${encodeURIComponent(packageId)}` : base;
}

/** The six items in the main navigation, in order. */
export const navKeys: RouteKey[] = ["home", "about", "packages", "stay", "documentation", "booking"];

export function navLabel(dict: Dictionary, key: RouteKey): string {
  const labels: Record<RouteKey, string> = {
    home: dict.nav.home,
    about: dict.nav.about,
    packages: dict.nav.packages,
    stay: dict.nav.stay,
    documentation: dict.nav.documentation,
    booking: dict.nav.booking,
    links: dict.links.title,
  };
  return labels[key];
}
