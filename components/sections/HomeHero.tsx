import { HeroCarousel } from "@/components/organisms/HeroCarousel";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

/**
 * The first screen, and the only hero on the site.
 *
 * Inner pages used to open on a smaller copy of this, which meant every route
 * started with the same photograph-and-title gesture and none of them felt
 * like an arrival. They now open on their own heading instead, and the full
 * bleed stage is kept for the home page, where it is actually earned.
 */
export function HomeHero({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return <HeroCarousel locale={locale} dict={dict} />;
}
