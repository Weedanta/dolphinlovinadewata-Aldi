import { NotFoundStage } from "@/components/sections/NotFoundStage";
import { getDictionary } from "@/lib/i18n";

/**
 * Next renders this outside the matched route, so there are no params here and
 * the locale cannot be read. Indonesian is the house language, so it is the
 * fallback.
 *
 * Reading the locale from a request header instead was tried and reverted:
 * touching headers() in this file opts every route in the group out of static
 * generation, and a prerendered site is worth more than translated 404 copy.
 */
export default function NotFound() {
  const locale = "id";

  return <NotFoundStage locale={locale} dict={getDictionary(locale)} />;
}
