import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/atoms/StructuredData";
import { AddOnsSection } from "@/components/sections/AddOnsSection";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ItinerarySection } from "@/components/sections/ItinerarySection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { PageIntro } from "@/components/sections/PageIntro";
import { PolicyStrip } from "@/components/sections/PolicyStrip";
import { defaultCurrency, getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/package">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "packages");
}

export default async function PackagePage({ params }: PageProps<"/[locale]/package">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const currency = defaultCurrency(locale);

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "packages")} />
      <PageIntro title={dict.packages.title} lede={dict.packages.lede} />
      <PackagesSection locale={locale} dict={dict} currency={currency} tone="foam" showHeading={false} />
      <AddOnsSection dict={dict} currency={currency} />
      <ItinerarySection dict={dict} />
      <PolicyStrip dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
