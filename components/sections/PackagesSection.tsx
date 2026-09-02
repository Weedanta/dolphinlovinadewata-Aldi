import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section, type Tone } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { PackageBrowser } from "@/components/organisms/PackageBrowser";
import type { Currency, Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";

export function PackagesSection({
  locale,
  dict,
  currency,
  tone = "shallow",
  eyebrow,
  showHeading = true,
}: {
  locale: Locale;
  dict: Dictionary;
  currency: Currency;
  tone?: Tone;
  eyebrow?: string;
  /** Off on the packages page, where the page header already says this. */
  showHeading?: boolean;
}) {
  return (
    <Section tone={tone} id="packages">
      <Container width="wide">
        <Stack gap="xl">
          {showHeading ? (
            <Reveal>
              <SectionHeading
                eyebrow={eyebrow}
                title={dict.packages.title}
                lede={dict.packages.lede}
              />
            </Reveal>
          ) : null}
          <PackageBrowser locale={locale} dict={dict} currency={currency} />
        </Stack>
      </Container>
    </Section>
  );
}
