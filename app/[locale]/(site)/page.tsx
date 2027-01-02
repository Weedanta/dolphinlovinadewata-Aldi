import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/atoms/StructuredData";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FacilitiesSafety } from "@/components/sections/FacilitiesSafety";
import { GalleryTeaser } from "@/components/sections/GalleryTeaser";
import { HomeHero } from "@/components/sections/HomeHero";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PickupBand } from "@/components/sections/PickupBand";
import { PolicyStrip } from "@/components/sections/PolicyStrip";
import { ReviewsStrip } from "@/components/sections/ReviewsStrip";
import { StayTeaser } from "@/components/sections/StayTeaser";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { getCatalog } from "@/lib/catalog";
import { defaultCurrency, getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

/*
  The home page used to be the one route with no metadata of its own, which
  was fine only for as long as the locale layout carried a canonical pointing
  at it. Now that the layout carries none, every route including this one
  writes its own title, description, canonical and hreflang set.
*/
export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "home", await getCatalog());
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const currency = defaultCurrency(locale);
  const catalog = await getCatalog();

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "home", catalog)} />
      <HomeHero locale={locale} dict={dict} />
      <PickupBand dict={dict} />
      <TrustStrip dict={dict} />
      <PackagesSection locale={locale} dict={dict} currency={currency} />
      <ItinerarySection dict={dict} />
      <StayTeaser locale={locale} dict={dict} />
      <FacilitiesSafety dict={dict} />
      <GalleryTeaser locale={locale} dict={dict} />
      <ReviewsStrip dict={dict} locale={locale} />
      <PolicyStrip dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
