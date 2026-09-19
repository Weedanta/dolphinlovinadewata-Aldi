import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/atoms/StructuredData";
import { CaptainStory } from "@/components/sections/CaptainStory";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { EthicsPledge } from "@/components/sections/EthicsPledge";
import { FacilitiesSafety } from "@/components/sections/FacilitiesSafety";
import { PageIntro } from "@/components/sections/PageIntro";
import { ReviewsStrip } from "@/components/sections/ReviewsStrip";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "about");
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "about")} />
      <PageIntro title={dict.about.title} lede={dict.about.lede} />
      <CaptainStory dict={dict} />
      <EthicsPledge dict={dict} />
      <FacilitiesSafety dict={dict} />
      <ReviewsStrip dict={dict} locale={locale} limit={3} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
