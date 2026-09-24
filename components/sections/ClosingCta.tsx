import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { PhotoPanel } from "@/components/atoms/PhotoPanel";
import { Stack } from "@/components/atoms/Stack";
import { closingPhoto } from "@/content/gallery";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/**
 * The last thing on every page. It is drawn as a photographic plate seated on
 * the light ground rather than a full width band, so the page ends on an
 * object the eye can land on instead of running off the bottom edge. The
 * picture is the bow of a boat at dawn, darkened on the left under the copy.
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
          <PhotoPanel src={closingPhoto}>
            <Stack gap="lg" className="max-w-xl">
              <Stack gap="sm">
                <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.02] text-balance">
                  {dict.closingCta.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-foam/85">
                  {dict.closingCta.lede}
                </p>
              </Stack>

              <Cluster gap="sm">
                <ActionLink
                  href={href(locale, "booking")}
                  size="lg"
                  icon="ArrowRight"
                >
                  {dict.closingCta.primaryCta}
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
            </Stack>
          </PhotoPanel>
        </Reveal>
      </Container>
    </Section>
  );
}
