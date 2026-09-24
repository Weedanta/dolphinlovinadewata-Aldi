import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/atoms/StructuredData";
import { AddOnsSection } from "@/components/sections/AddOnsSection";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PhotoIntro } from "@/components/sections/PhotoIntro";
import { PolicyStrip } from "@/components/sections/PolicyStrip";
import { getCatalog } from "@/lib/catalog";
import { defaultCurrency, getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/package">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "packages", await getCatalog());
}

export default async function PackagePage({ params }: PageProps<"/[locale]/package">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const currency = defaultCurrency(locale);
  const catalog = await getCatalog();

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "packages", catalog)} />
      <PhotoIntro page="packages" title={dict.packages.title} lede={dict.packages.lede} />
      <PackagesSection locale={locale} dict={dict} currency={currency} tone="foam" showHeading={false} />
      <AddOnsSection locale={locale} dict={dict} />
      <ItinerarySection dict={dict} />
      <PolicyStrip dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
