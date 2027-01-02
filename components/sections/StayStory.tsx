import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { PhotoFrame } from "@/components/atoms/PhotoFrame";
import { Prose } from "@/components/atoms/Prose";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { FeatureTile } from "@/components/molecules/FeatureTile";
import { stayFeatureIcons, stayStoryPhoto } from "@/content/stay";
import { photoAlt } from "@/lib/altText";
import type { Dictionary } from "@/lib/i18n";

/** Why sleep here rather than anywhere else, then the client's three facts. */
export function StayStory({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam" size="tight">
      <Container width="wide">
        <Stack gap="xl">
          <Columns align="center">
            <Reveal>
              <Stack gap="md">
                <SectionHeading title={dict.stay.storyTitle} />
                {dict.stay.story.map((paragraph) => (
                  <Prose key={paragraph}>{paragraph}</Prose>
                ))}
              </Stack>
            </Reveal>

            <Reveal order={1}>
              <PhotoFrame
                src={stayStoryPhoto.src}
                alt={photoAlt(dict, stayStoryPhoto.altKey)}
                ratio="landscape"
                scrim={false}
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </Reveal>
          </Columns>

          <Grid cols={3} gap="md" as="ul">
            {dict.stay.features.map((feature, i) => (
              <Reveal key={feature.title} as="li" order={i}>
                <FeatureTile
                  icon={stayFeatureIcons[i] ?? "Waves"}
                  title={feature.title}
                  body={feature.body}
                />
              </Reveal>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
