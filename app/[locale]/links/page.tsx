import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  GoogleGlyph,
  GoogleMapsGlyph,
  InstagramGlyph,
  TikTokGlyph,
  WhatsAppGlyph,
} from "@/components/atoms/BrandGlyph";
import { BrandMark } from "@/components/atoms/BrandMark";
import { Container } from "@/components/atoms/Container";
import { Divider } from "@/components/atoms/Divider";
import { PhotoStage } from "@/components/atoms/PhotoStage";
import { Prose } from "@/components/atoms/Prose";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { LinkRow } from "@/components/molecules/LinkRow";
import { portraitPhoto } from "@/content/gallery";
import { site } from "@/content/site";
import { photoAlt } from "@/lib/altText";
import { getCatalog } from "@/lib/catalog";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/links">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "links", await getCatalog());
}

/**
 * A link hub in the shape people already know from Linktree, but hosted here so
 * the traffic, the styling and the analytics stay with the business.
 *
 * It carries no header and no footer, only the column of cards, standing on one
 * photograph of a dolphin under open water. The chrome is removed in the route
 * itself: this page sits outside the (site) group, which is where the header,
 * the footer and the WhatsApp dock live.
 */
export default async function LinksPage({ params }: PageProps<"/[locale]/links">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <PhotoStage src={portraitPhoto.src} alt={photoAlt(dict, portraitPhoto.altKey)}>
      <Container width="narrow">
        <Stack gap="lg" className="mx-auto max-w-md">
          <Stack gap="sm" align="center">
            <BrandMark size="lg" />
            <SectionHeading title={site.name} level={2} />
            <Prose size="sm" className="opacity-90">
              {dict.links.lede}
            </Prose>
          </Stack>

          <Stack gap="sm" as="ul">
            <LinkRow
              href={whatsAppLink()}
              title={dict.links.whatsapp}
              subtitle={dict.links.whatsappSub}
              mark={<WhatsAppGlyph size={24} />}
              theme="whatsapp"
              tag={dict.links.recommended}
              highlight
              external
            />
            <LinkRow
              href={href(locale, "booking")}
              title={dict.links.booking}
              subtitle={dict.links.bookingSub}
              icon="Calendar"
              theme="booking"
            />
            <LinkRow
              href={href(locale, "packages")}
              title={dict.links.packages}
              subtitle={dict.links.packagesSub}
              icon="Globe"
              theme="packages"
            />
            <LinkRow
              href={href(locale, "stay")}
              title={dict.links.stay}
              subtitle={dict.links.staySub}
              icon="BedDouble"
              theme="stay"
            />
            <LinkRow
              href={site.meetingPointMapsUrl}
              title={dict.links.maps}
              subtitle={dict.links.mapsSub}
              mark={<GoogleMapsGlyph size={22} />}
              theme="maps"
              external
            />
          </Stack>

          <Divider label={dict.links.exploreMore} />

          <Stack gap="sm" as="ul">
            <LinkRow
              href={href(locale, "documentation")}
              title={dict.links.gallery}
              subtitle={dict.links.gallerySub}
              icon="Camera"
              theme="gallery"
            />
            <LinkRow
              href={site.instagramUrl}
              title={dict.links.instagram}
              subtitle={dict.links.instagramSub}
              mark={<InstagramGlyph size={21} brand />}
              theme="instagram"
              external
            />
            <LinkRow
              href={site.tiktokUrl}
              title={dict.links.tiktok}
              subtitle={dict.links.tiktokSub}
              mark={<TikTokGlyph size={21} brand />}
              theme="tiktok"
              external
            />
            <LinkRow
              href={site.googleReviewsUrl}
              title={dict.links.reviewUs}
              subtitle={dict.links.reviewUsSub}
              mark={<GoogleGlyph size={20} />}
              theme="google"
              external
            />
          </Stack>
        </Stack>
      </Container>
    </PhotoStage>
  );
}
