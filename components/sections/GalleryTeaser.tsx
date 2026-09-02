import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { PolaroidTile } from "@/components/molecules/PolaroidTile";
import { photos } from "@/content/gallery";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";

/**
 * Four prints from the morning, laid out on the light ground rather than on a
 * dark panel. Keeping this section in daylight matters: the trip happens at
 * sunrise, and a black gallery would tell the visitor the opposite.
 */
export function GalleryTeaser({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const featured = photos.slice(0, 4);

  return (
    <Section tone="lagoon">
      <Container width="wide">
        <Stack gap="xl">
          <Reveal>
            <Cluster justify="between" align="end" gap="md">
              <SectionHeading
                title={dict.gallery.title}
                lede={dict.gallery.lede}
              />
              <ActionLink
                href={href(locale, "documentation")}
                variant="outline"
                icon="ArrowRight"
              >
                {dict.nav.documentation}
              </ActionLink>
            </Cluster>
          </Reveal>

          <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.map((photo, index) => (
              <Reveal key={photo.src} as="li" order={index}>
                <PolaroidTile photo={photo} dict={dict} index={index} />
              </Reveal>
            ))}
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
