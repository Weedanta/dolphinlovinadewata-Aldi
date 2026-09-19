import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { Cluster } from "@/components/atoms/Cluster";
import { Container } from "@/components/atoms/Container";
import { Divider } from "@/components/atoms/Divider";
import { Reveal } from "@/components/atoms/Reveal";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { TimeStamp } from "@/components/atoms/TimeStamp";
import { LinkRow } from "@/components/molecules/LinkRow";
import { DEPARTURE_MINUTES } from "@/content/itinerary";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

/**
 * The dead end.
 *
 * This is the one route that opens on neither a hero nor a PageIntro. Both of
 * those are the start of a page with content under them, and there is nothing
 * under this one, so it is a single centred stage on deep water with the whole
 * message stacked down the middle of it.
 *
 * The code is set large, and in aqua rather than in the paper colour the words
 * use. It is the loud object and the heading is the message, so the two are not
 * left competing over the same white. Aqua is the shade the system already
 * keeps for marks that have to carry on deep water, which is what a status code
 * is.
 *
 * It closes on the departure time. Every other page here is organised around
 * one fixed fact, that the boat leaves at 06.00 and you stand at the meeting
 * point at 05.45, and this is the only screen where the reader has fallen off
 * that schedule. Ending on the clock puts them back on it, and it is the reason
 * this is not simply an apology with links underneath.
 */
export function NotFoundStage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    /*
      The pull up has to equal the header's height exactly, the same figure the
      home hero and every PageIntro use, so the water runs to the top edge and
      the floating rail sits on it rather than on a strip of paper above it.

      The padding is the tight step rather than the loose one most sections
      take. Grow already stretches this to the height of the window and centres
      the stack inside it, so the loose step only added height the page did not
      have and pushed the last card under the fold on a laptop.
    */
    <Section
      tone="abyss"
      size="tight"
      grow
      className="-mt-[4.75rem] flex flex-col justify-center pt-28 sm:pt-32"
    >
      <Container width="narrow">
        <Reveal>
          <Stack gap="lg" align="center">
            <Stack gap="sm" align="center">
              <p className="font-display text-[clamp(4.5rem,17vw,10rem)] leading-[0.82] tabular-nums text-shallow">
                {dict.common.notFoundCode}
              </p>
              <h1 className="font-display text-balance text-[clamp(1.75rem,4.4vw,2.75rem)] leading-[1.04]">
                {dict.common.notFoundTitle}
              </h1>
              <p className="max-w-md text-pretty text-[16px] leading-relaxed text-foam/70">
                {dict.common.notFoundBody}
              </p>
            </Stack>

            {/*
              The cards keep their own left alignment inside the centred
              column. A row of destinations is read down its titles, and
              centring those would leave the eye no edge to run along.
            */}
            <Stack gap="sm" as="ul" className="w-full max-w-md text-left">
              <LinkRow
                href={href(locale, "booking")}
                title={dict.links.booking}
                subtitle={dict.links.bookingSub}
                icon="Sunrise"
                theme="booking"
              />
              <LinkRow
                href={href(locale, "packages")}
                title={dict.links.packages}
                subtitle={dict.links.packagesSub}
                icon="Sailboat"
                theme="packages"
              />
              <LinkRow
                href={whatsAppLink()}
                title={dict.links.whatsapp}
                subtitle={dict.links.whatsappSub}
                mark={<WhatsAppGlyph size={19} brand />}
                theme="whatsapp"
                external
              />
            </Stack>

            <Stack gap="md" className="w-full max-w-md">
              <Divider />
              <Cluster gap="sm" align="baseline" justify="center">
                <p className="text-[14.5px] leading-relaxed text-foam/65">
                  {dict.common.notFoundDeparture}
                </p>
                <TimeStamp
                  minutes={DEPARTURE_MINUTES}
                  size="lg"
                  className="text-shallow"
                />
              </Cluster>
            </Stack>
          </Stack>
        </Reveal>
      </Container>
    </Section>
  );
}
