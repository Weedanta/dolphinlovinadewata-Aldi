import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { PhotoCtaBand } from "@/components/organisms/PhotoCtaBand";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/** The About page's own close: a sunset plate with the two ways onward. */
export function AboutCta({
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
          <PhotoCtaBand
            src="/photos/hero/slide-2-journey.webp"
            title={dict.about.ctaTitle}
            lede={dict.about.ctaLede}
            actions={
              <>
                <ActionLink
                  href={href(locale, "packages")}
                  size="lg"
                  icon="ArrowRight"
                >
                  {dict.about.ctaPrimary}
                </ActionLink>
                <ActionLink
                  href={whatsAppLink()}
                  variant="onDark"
                  size="lg"
                  external
                  mark={<WhatsAppGlyph size={18} />}
                >
                  {dict.about.ctaSecondary}
                </ActionLink>
              </>
            }
          />
        </Reveal>
      </Container>
    </Section>
  );
}
