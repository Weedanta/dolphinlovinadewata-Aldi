import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { GalleryBrowser } from "@/components/organisms/GalleryBrowser";
import { stayCategories, stayPhotos } from "@/content/stay";
import type { Dictionary } from "@/lib/i18n";

/** Every photograph of the rooms, filtered by room, bathroom and garden. */
export function StayGallery({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <SectionHeading
              title={dict.stay.galleryTitle}
              lede={dict.stay.galleryLede}
            />
          </Reveal>
          <GalleryBrowser
            dict={dict}
            photos={stayPhotos}
            categories={stayCategories}
            label={dict.stay.galleryTitle}
          />
        </Stack>
      </Container>
    </Section>
  );
}
