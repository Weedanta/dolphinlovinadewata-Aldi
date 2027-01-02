import { ActionLink } from "@/components/atoms/ActionLink";
import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { Container } from "@/components/atoms/Container";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { PhotoCtaBand } from "@/components/organisms/PhotoCtaBand";
import { stayClosingPhoto } from "@/content/stay";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/** The rooms page's close: ask about a room, or go and pick the trip. */
export function StayCta({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Section tone="foam" size="tight" className="pt-0 sm:pt-0">
      <Container width="wide">
        <Reveal>
          <PhotoCtaBand
            src={stayClosingPhoto}
            title={dict.stay.ctaTitle}
            lede={dict.stay.ctaLede}
            actions={
              <>
                <ActionLink
                  href={whatsAppLink(dict.stay.whatsappMessage)}
                  size="lg"
                  external
                  mark={<WhatsAppGlyph size={18} />}
                >
                  {dict.stay.ctaPrimary}
                </ActionLink>
                <ActionLink
                  href={href(locale, "packages")}
                  variant="onDark"
                  size="lg"
                >
                  {dict.stay.ctaSecondary}
                </ActionLink>
              </>
            }
          />
        </Reveal>
      </Container>
    </Section>
  );
}
