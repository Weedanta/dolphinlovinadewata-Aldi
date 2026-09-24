import { getCatalog } from "@/lib/catalog";
import { isLocale, locales } from "@/lib/i18n";
import { routes, type RouteKey } from "@/lib/routes";
import { renderShareCard } from "@/lib/shareCard";

/**
 * The share card for each page in each language, at /id/og/home,
 * /en/og/packages and so on: the page's own photograph with the name and the
 * page title set over it. lib/seo.ts points og:image and twitter:image here.
 *
 * Every card is drawn at build time rather than on the first share. A chat
 * client fetches the image the moment someone pastes a link and gives up
 * quickly, so the picture has to already exist, and dynamicParams = false
 * turns any other path into a 404 instead of a render on demand.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  const keys = Object.keys(routes) as RouteKey[];
  return locales.flatMap((locale) => keys.map((key) => ({ locale, key })));
}

function isRouteKey(value: string): value is RouteKey {
  return Object.hasOwn(routes, value);
}

export async function GET(_request: Request, { params }: RouteContext<"/[locale]/og/[key]">) {
  const { locale, key } = await params;
  if (!isLocale(locale) || !isRouteKey(key)) {
    return new Response(null, { status: 404 });
  }

  const card = await renderShareCard(locale, key, await getCatalog());
  return new Response(new Uint8Array(card), {
    headers: { "Content-Type": "image/jpeg" },
  });
}
