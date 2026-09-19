import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/atoms/Container";
import { Section } from "@/components/atoms/Section";
import { StructuredData } from "@/components/atoms/StructuredData";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageIntro } from "@/components/sections/PageIntro";
import { ReviewsStrip } from "@/components/sections/ReviewsStrip";
import { GalleryBrowser } from "@/components/organisms/GalleryBrowser";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/documentation">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "documentation");
}

export default async function DocumentationPage({
  params,
}: PageProps<"/[locale]/documentation">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "documentation")} />
      <PageIntro title={dict.gallery.title} lede={dict.gallery.lede} />
      <Section tone="foam">
        <Container width="wide">
          <GalleryBrowser dict={dict} />
        </Container>
      </Section>
      <ReviewsStrip dict={dict} locale={locale} limit={6} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
