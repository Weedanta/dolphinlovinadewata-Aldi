import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import { PhotoFrame } from "@/components/atoms/PhotoFrame";
import { Prose } from "@/components/atoms/Prose";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { CheckItem } from "@/components/molecules/CheckItem";
import { photoAlt } from "@/lib/altText";
import type { Dictionary } from "@/lib/i18n";

/** Why the trip starts here: the photograph on the left, the reasons beside it. */
export function WhyLovina({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam" size="tight" className="pt-4 sm:pt-6">
      <Container width="wide">
        <Columns align="center" ratio="wideRight">
          <Reveal from="left">
            <PhotoFrame
              src="/photos/dokumentasi/07-dolphin.webp"
              alt={photoAlt(dict, "dolphin")}
              ratio="landscape"
              scrim={false}
              caption={dict.about.whyCaption}
              sizes="(min-width: 1024px) 45vw, 90vw"
            />
          </Reveal>

          <Reveal order={1}>
            <Stack gap="md">
              <SectionHeading title={dict.about.whyTitle} />
              {dict.about.why.map((paragraph) => (
                <Prose key={paragraph} size="sm">
                  {paragraph}
                </Prose>
              ))}
              <Stack as="ul" gap="sm" className="pt-2">
                {dict.about.whyPoints.map((point) => (
                  <CheckItem key={point}>{point}</CheckItem>
                ))}
              </Stack>
            </Stack>
          </Reveal>
        </Columns>
      </Container>
    </Section>
  );
}
