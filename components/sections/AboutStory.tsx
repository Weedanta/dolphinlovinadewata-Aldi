import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import type { GlyphName } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { PhotoFrame } from "@/components/atoms/PhotoFrame";
import { Prose } from "@/components/atoms/Prose";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { FeatureTile } from "@/components/molecules/FeatureTile";
import { storyPhoto } from "@/content/gallery";
import type { Locale } from "@/content/types";
import { photoAlt } from "@/lib/altText";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";

/* In the order the dictionary lists them: captain, boat, group size. */
const featureIcons: GlyphName[] = ["UserRound", "Ship", "Users"];

/** The captain and the boat, then the three facts that follow from them. */
export function AboutStory({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section tone="foam" size="tight">
      <Container width="wide">
        <Stack gap="xl">
          <Columns align="center">
            <Reveal>
              <Stack gap="md">
                <SectionHeading title={dict.about.storyTitle} />
                {dict.about.story.map((paragraph) => (
                  <Prose key={paragraph} size="sm">
                    {paragraph}
                  </Prose>
                ))}
                <Cluster className="pt-3">
                  <ActionLink
                    href={`${href(locale, "home")}#itinerary`}
                    size="lg"
                    icon="ArrowRight"
                  >
                    {dict.about.storyCta}
                  </ActionLink>
                </Cluster>
              </Stack>
            </Reveal>

            <Reveal order={1}>
              <PhotoFrame
                src={storyPhoto.src}
                alt={photoAlt(dict, storyPhoto.altKey)}
                ratio="landscape"
                scrim={false}
                caption={dict.about.storyCaption}
                sizes="(min-width: 1024px) 45vw, 90vw"
              />
            </Reveal>
          </Columns>

          <Grid cols={3} gap="md" as="ul">
            {dict.about.features.map((feature, i) => (
              <Reveal key={feature.title} as="li" order={i}>
                <FeatureTile
                  icon={featureIcons[i] ?? "Waves"}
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
