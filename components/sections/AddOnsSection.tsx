import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { AddOnRow } from "@/components/molecules/AddOnRow";
import { addOns } from "@/content/addons";
import type { Currency } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

export function AddOnsSection({
  dict,
  currency,
}: {
  dict: Dictionary;
  currency: Currency;
}) {
  return (
    <Section tone="foam" id="add-ons">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <SectionHeading title={dict.addOns.title} lede={dict.addOns.lede} />
          </Reveal>
          <Grid cols={2} gap="lg" as="ul">
            {addOns.map((addOn) => (
              <AddOnRow
                key={addOn.id}
                addOn={addOn}
                dict={dict}
                currency={currency}
              />
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
