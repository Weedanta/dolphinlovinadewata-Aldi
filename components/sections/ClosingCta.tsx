import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/**
 * The last thing on every page. It is drawn as a deep water plate seated on
 * the light ground rather than a full width band, so the page ends on an
 * object the eye can land on instead of running off the bottom edge.
 */
export function ClosingCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section tone="foam" size="tight">
      <Container width="wide">
        <Reveal>
          <Surface bezel tone="dark" padding="lg" className="shadow-lift">
            <Cluster
              justify="between"
              align="center"
              gap="lg"
              className="lg:flex-nowrap"
            >
              <Stack gap="sm" className="max-w-lg">
                <Eyebrow onDark>{dict.schedule.meeting}</Eyebrow>
                <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.02] text-balance">
                  {dict.booking.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-foam/70">
                  {dict.booking.lede}
                </p>
              </Stack>

              <Cluster gap="sm">
                <ActionLink
                  href={href(locale, "booking")}
                  size="lg"
                  icon="ArrowRight"
                >
                  {dict.hero.primaryCta}
                </ActionLink>
                <ActionLink
                  href={whatsAppLink()}
                  variant="onDark"
                  size="lg"
                  external
                  mark={<WhatsAppGlyph size={18} />}
                >
                  {dict.footer.whatsapp}
                </ActionLink>
              </Cluster>
            </Cluster>
          </Surface>
        </Reveal>
      </Container>
    </Section>
  );
}
