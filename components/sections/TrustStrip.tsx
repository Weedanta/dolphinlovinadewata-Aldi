import type { GlyphName } from "@/components/atoms/Glyph";
import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { FactCard } from "@/components/molecules/FactCard";
import type { Dictionary } from "@/lib/i18n";

/*
  One icon per fact, in the dictionary's order: the meeting time, the boat's
  capacity, children free. The icons are not language, so they live here
  rather than being written twice into both dictionaries.
*/
const icons: readonly GlyphName[] = ["Clock", "Users", "Family"];

/**
 * Three fixed facts rather than three claims. Every figure here is something
 * the operator commits to, not a marketing number, so each one gets its own
 * card, its own icon and one line under the figure saying what it rests on.
 */
export function TrustStrip({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam" size="tight">
      <Container width="wide">
        <Grid cols={3} gap="md" as="ul">
          {dict.trust.items.map((item, index) => (
            <Reveal key={item.label} as="li" order={index}>
              <FactCard
                icon={icons[index] ?? "Check"}
                label={item.label}
                value={item.value}
                note={item.note}
              />
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
