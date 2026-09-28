import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { ItineraryRail } from "@/components/organisms/ItineraryRail";
import { itinerary } from "@/content/itinerary";
import type { Dictionary } from "@/lib/i18n";

export function ItinerarySection({ dict }: { dict: Dictionary }) {
  const beats = itinerary.map((beat) => ({
    ...beat,
    copy: dict.itinerary.beats[beat.id as keyof typeof dict.itinerary.beats],
  }));

  return (
    /*
      The rail is deliberately not inside the Container. It has to reach both
      edges of the screen, and it pays back the Container's gutter as its own
      padding so the first card still lines up with the heading above it.
    */
    <Section tone="foam" id="itinerary">
      <Stack gap="xl">
        <Container>
          <Reveal>
            <SectionHeading
              title={dict.itinerary.title}
              lede={dict.itinerary.lede}
            />
          </Reveal>
        </Container>

        <ItineraryRail
          beats={beats.map((beat) => ({
            id: beat.id,
            atMinutes: beat.atMinutes,
            icon: beat.icon,
            photo: beat.photo,
            title: beat.copy.title,
            body: beat.copy.body,
          }))}
          label={dict.itinerary.title}
        />

        <Container>
          <p className="max-w-xl text-[14px] leading-relaxed text-ink-soft">
            {dict.itinerary.footnote}
          </p>
        </Container>
      </Stack>
    </Section>
  );
}
