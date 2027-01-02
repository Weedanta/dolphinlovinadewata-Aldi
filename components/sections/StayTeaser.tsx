import { ActionLink } from "@/components/atoms/ActionLink";
import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { Cluster } from "@/components/atoms/Cluster";
import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { CheckItem } from "@/components/molecules/CheckItem";
import { PhotoTrio } from "@/components/molecules/PhotoTrio";
import { stayTeaserPhotos } from "@/content/stay";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/**
 * The rooms, on the home page.
 *
 * It follows the itinerary because that is where the question comes up: the
 * reader has just seen that the morning starts at 05.45 and is working out
 * where to sleep the night before.
 */
export function StayTeaser({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section tone="abyss" id="stay">
      <Container width="wide">
        <Columns align="center" ratio="wideRight">
          <Reveal>
            <Stack gap="lg">
              <SectionHeading
                title={dict.stay.teaserTitle}
                lede={dict.stay.teaserLede}
                onDark
              />
              <Stack as="ul" gap="sm">
                {dict.stay.teaserPoints.map((point) => (
                  <CheckItem key={point} onDark>
                    {point}
                  </CheckItem>
                ))}
              </Stack>
              <Cluster gap="sm">
                <ActionLink
                  href={href(locale, "stay")}
                  size="lg"
                  icon="ArrowRight"
                >
                  {dict.stay.teaserCta}
                </ActionLink>
                <ActionLink
                  href={whatsAppLink(dict.stay.whatsappMessage)}
                  variant="onDark"
                  size="lg"
                  external
                  mark={<WhatsAppGlyph size={18} />}
                >
                  {dict.stay.ctaPrimary}
                </ActionLink>
              </Cluster>
            </Stack>
          </Reveal>

          <Reveal order={1}>
            <PhotoTrio
              lead={stayTeaserPhotos.lead}
              pair={stayTeaserPhotos.pair}
              dict={dict}
            />
          </Reveal>
        </Columns>
      </Container>
    </Section>
  );
}
