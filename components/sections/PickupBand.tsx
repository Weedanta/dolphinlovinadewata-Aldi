import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import { Prose } from "@/components/atoms/Prose";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import { PickupPicker } from "@/components/organisms/PickupPicker";
import type { Dictionary } from "@/lib/i18n";

/**
 * The hero's old working part, given a band of its own.
 *
 * Choosing where you are staying answers the question every traveller actually
 * has, which is what time they need to be awake. Tucked into the corner of a
 * photograph it read as decoration; on its own ground, directly under the
 * hero, it is the first useful thing you can do on the site.
 */
export function PickupBand({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="shallow" size="tight">
      <Container width="wide">
        <Columns ratio="wideLeft" align="center">
          <Reveal>
            <Stack gap="sm">
              <SectionHeading title={dict.hero.pickupTitle} />
              <Prose size="lg">{dict.hero.lede}</Prose>
            </Stack>
          </Reveal>

          <Reveal order={1} from="right">
            <Surface tone="paper" padding="lg" bezel className="shadow-lift">
              <PickupPicker dict={dict} />
            </Surface>
          </Reveal>
        </Columns>
      </Container>
    </Section>
  );
}
