import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Glyph } from "@/components/atoms/Glyph";
import { Section } from "@/components/atoms/Section";
import { Prose } from "@/components/atoms/Prose";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { StructuredData } from "@/components/atoms/StructuredData";
import { Surface } from "@/components/atoms/Surface";
import { BookingBuilder } from "@/components/organisms/BookingBuilder";
import { PhotoIntro } from "@/components/sections/PhotoIntro";
import { PolicyStrip } from "@/components/sections/PolicyStrip";
import { site } from "@/content/site";
import { getCatalog } from "@/lib/catalog";
import { packageById } from "@/lib/catalog/select";
import { getTodayString } from "@/lib/date";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structuredData";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/booking">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "booking", await getCatalog());
}

export default async function BookingPage({
  params,
  searchParams,
}: PageProps<"/[locale]/booking">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  /*
    A package chosen on the trips page arrives here as ?package=. It is checked
    against the price list rather than trusted: an unknown id leaves the builder
    on its own default instead of pricing a trip that does not exist.
  */
  const catalog = await getCatalog();
  const requested = (await searchParams).package;
  const initialPackageId =
    typeof requested === "string" && packageById(catalog, requested) ? requested : undefined;

  return (
    <>
      <StructuredData data={pageStructuredData(locale, "booking", catalog)} />
      <PhotoIntro page="booking" title={dict.booking.title} lede={dict.booking.lede} />

      {/*
        One narrow column, centred. The flow used to run beside a sticky
        receipt, which meant the questions were pinned to the left of a wide
        page and the phone, where this is actually read, got a layout designed
        for the desktop it was cut down from.
      */}
      <Section tone="foam">
        <Container width="narrow">
          <BookingBuilder
            dict={dict}
            serverToday={getTodayString()}
            initialPackageId={initialPackageId}
          />
        </Container>
      </Section>

      <Section tone="shallow" size="tight">
        <Container width="wide">
          <Surface tone="paper" padding="lg" bezel>
            <Stack gap="sm">
              <SectionHeading title={dict.booking.meetingTitle} level={3} />
              <Prose>{dict.booking.meetingBody}</Prose>
              <Prose size="sm">{site.meetingPoint}</Prose>
              <Cluster>
                <ActionLink
                  href={site.meetingPointMapsUrl}
                  variant="outline"
                  external
                  mark={<Glyph name="MapPin" size={16} />}
                >
                  {dict.booking.openMaps}
                </ActionLink>
              </Cluster>
            </Stack>
          </Surface>
        </Container>
      </Section>

      <PolicyStrip dict={dict} />
    </>
  );
}
