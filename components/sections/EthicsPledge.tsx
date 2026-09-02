import { Columns } from "@/components/atoms/Columns";
import { Container } from "@/components/atoms/Container";
import { Glyph } from "@/components/atoms/Glyph";
import { Prose } from "@/components/atoms/Prose";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import type { Dictionary } from "@/lib/i18n";

/**
 * The part of the trip the operator will not sell harder. Dolphin watching in
 * Lovina has a reputation for boats chasing pods, so saying plainly what we do
 * not do is worth more than another photograph.
 */
export function EthicsPledge({ dict }: { dict: Dictionary }) {
  return (
    <Section tone="abyss">
      <Container width="wide">
        <Columns ratio="wideLeft">
          <Stack gap="md">
            <SectionHeading title={dict.about.ethicsTitle} onDark />
            <Prose className="text-foam/80">{dict.about.ethics}</Prose>
          </Stack>

          <Stack gap="none" as="ul" className="self-center">
            {dict.about.ethicsPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 border-b border-foam/12 py-4 last:border-b-0"
              >
                <Glyph name="Waves" size={18} className="mt-0.5 text-shallow" />
                <span className="text-sm text-foam/85">{point}</span>
              </li>
            ))}
          </Stack>
        </Columns>
      </Container>
    </Section>
  );
}
