import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { PolicyItem } from "@/components/molecules/PolicyItem";
import type { Dictionary } from "@/lib/i18n";

export function PolicyStrip({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="foam">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <SectionHeading title={dict.policies.title} />
          </Reveal>
          <Grid cols={4} gap="md" as="ul">
            {dict.policies.items.map((item) => (
              <PolicyItem
                key={item.title}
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
