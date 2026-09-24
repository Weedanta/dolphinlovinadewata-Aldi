import { Container } from "@/components/atoms/Container";
import type { GlyphName } from "@/components/atoms/Glyph";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { PolicyItem } from "@/components/molecules/PolicyItem";
import type { Dictionary } from "@/lib/i18n";

/*
  One icon per policy, in the dictionary's order: paying on the day, children
  free, the meeting point, the sea deciding the schedule.
*/
const icons: readonly GlyphName[] = ["Wallet", "Family", "MapPin", "Waves"];

export function PolicyStrip({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <SectionHeading title={dict.policies.title} />
          </Reveal>
          <Grid cols={4} gap="md" as="ul">
            {dict.policies.items.map((item, index) => (
              <PolicyItem
                key={item.title}
                icon={icons[index] ?? "Check"}
                title={item.title}
                body={item.body}
              />
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
