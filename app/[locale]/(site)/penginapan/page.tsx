import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/atoms/StructuredData";
import { PhotoIntro } from "@/components/sections/PhotoIntro";
import { StayCta } from "@/components/sections/StayCta";
import { StayFacilities } from "@/components/sections/StayFacilities";
import { StayGallery } from "@/components/sections/StayGallery";
import { StayStory } from "@/components/sections/StayStory";
import { getCatalog } from "@/lib/catalog";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/penginapan">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "stay", await getCatalog());
}

export default async function StayPage({
  params,
}: PageProps<"/[locale]/penginapan">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const catalog = await getCatalog();

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "stay", catalog)} />
      <PhotoIntro page="stay" title={dict.stay.title} lede={dict.stay.lede} />
      <StayStory dict={dict} />
      <StayFacilities dict={dict} />
      <StayGallery dict={dict} />
      <StayCta locale={locale} dict={dict} />
    </>
  );
}
