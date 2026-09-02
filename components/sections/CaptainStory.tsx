import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import { PhotoFrame } from "@/components/atoms/PhotoFrame";
import { Prose } from "@/components/atoms/Prose";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { storyPhoto } from "@/content/gallery";
import { photoAlt } from "@/lib/altText";
import type { Dictionary } from "@/lib/i18n";

export function CaptainStory({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam">
      <Container width="wide">
        <Columns align="center">
          <Reveal>
            <Stack gap="md">
              <SectionHeading title={dict.about.storyTitle} />
              <Prose>{dict.about.story}</Prose>
              <Stack gap="sm" className="pt-4">
                <SectionHeading title={dict.about.whyTitle} level={3} />
                <Prose>{dict.about.why}</Prose>
              </Stack>
            </Stack>
          </Reveal>

          <Reveal order={1}>
            <PhotoFrame
              src={storyPhoto.src}
              alt={photoAlt(dict, storyPhoto.altKey)}
              ratio="portrait"
              scrim={false}
              sizes="(min-width: 1024px) 45vw, 90vw"
            />
          </Reveal>
        </Columns>
      </Container>
    </Section>
  );
}
