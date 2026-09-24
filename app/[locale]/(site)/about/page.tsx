import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/atoms/StructuredData";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutStory } from "@/components/sections/AboutStory";
import { PhotoIntro } from "@/components/sections/PhotoIntro";
import { WhyLovina } from "@/components/sections/WhyLovina";
import { getCatalog } from "@/lib/catalog";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "about", await getCatalog());
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const catalog = await getCatalog();

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "about", catalog)} />
      {/* Built to the client mockup, section for section. */}
      <PhotoIntro page="about" title={dict.about.title} lede={dict.about.lede} />
      <AboutStory locale={locale} dict={dict} />
      <WhyLovina dict={dict} />
      <AboutCta locale={locale} dict={dict} />
    </>
  );
}
