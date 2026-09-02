import { Container } from "@/components/atoms/Container";
import { CountUp } from "@/components/atoms/CountUp";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import type { Dictionary } from "@/lib/i18n";

/**
 * Three fixed facts rather than three claims. Every figure here is something
 * the operator commits to, not a marketing number, so each one gets its own
 * plate and enough air around it to be read as a statement.
 *
 * The numbers count up as they arrive, which is the one place on the site
 * where drawing the eye to a figure is the point.
 */
export function TrustStrip({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam" size="tight">
      <Container width="wide">
        <Grid cols={3} gap="md" as="ul">
          {dict.trust.items.map((item, index) => (
            <Reveal key={item.label} as="li" order={index}>
              <Surface tone="paper" padding="lg" className="h-full">
                <Stack gap="xs">
                  <CountUp
                    value={item.value}
                    className="font-display text-[clamp(2.5rem,4.4vw,3.5rem)] leading-none tabular-nums"
                  />
                  <span className="text-[14.5px] text-ink-soft">
                    {item.label}
                  </span>
                </Stack>
              </Surface>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
