import { Container } from "@/components/atoms/Container";
import { Grid } from "@/components/atoms/Grid";
import { Reveal } from "@/components/atoms/Reveal";
import { SectionHeading } from "@/components/atoms/SectionHeading";
import { Section } from "@/components/atoms/Section";
import { Stack } from "@/components/atoms/Stack";
import { ExtraCard } from "@/components/molecules/ExtraCard";
import { PriceNote } from "@/components/molecules/PriceNote";
import { stayAddOnPhoto } from "@/content/stay";
import type { AddOn, Locale } from "@/content/types";
import { getCatalog } from "@/lib/catalog";
import { pickText } from "@/lib/catalog/text";
import type { Dictionary } from "@/lib/i18n";
import { lowestRate } from "@/lib/pricing";
import { bookingHref, href } from "@/lib/routes";
import { whatsAppLink } from "@/lib/whatsapp";

const addOnFrom = (addOn: AddOn): number =>
  addOn.pricing.kind === "tiered" ? lowestRate(addOn.pricing.tiers) : addOn.pricing.priceIdr;

/**
 * What a guest can add to any trip, as cards: the hotel pickup first, because
 * nearly everyone needs it, then each add-on, then a room for the night. Photos
 * come from the admin panel; a card without one shows its icon. The room is the
 * one card that is not in the catalog, and it leads to its own page.
 */
export async function AddOnsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { addOns, pickups } = await getCatalog();

  const priced = pickups.filter((area) => !area.onRequest);
  const cheapestPickup = priced.length
    ? Math.min(...priced.map((area) => area.surchargeIdr))
    : null;
  const pickupPhoto = pickups.find((area) => area.photoUrl)?.photoUrl ?? null;
  const bookHref = bookingHref(locale);
  const bookWith = (name: string) => dict.addOns.bookWith.replace("{name}", name);

  return (
    <Section tone="foam" id="add-ons">
      <Container width="wide">
        <Stack gap="lg">
          <Reveal>
            <SectionHeading title={dict.addOns.sectionTitle} lede={dict.addOns.sectionLede} />
          </Reveal>
          <Grid cols={3} gap="sm" as="ul">
            {pickups.length > 0 ? (
              <ExtraCard
                title={dict.addOns.pickupTitle}
                blurb={dict.addOns.pickupBlurb}
                photoUrl={pickupPhoto}
                icon="Car"
                fromLabel={dict.packages.from}
                amountIdr={cheapestPickup ? cheapestPickup : null}
                unit={dict.hero.surchargeUnit}
                freeLabel={dict.addOns.pickupFree}
                href={bookHref}
                actionLabel={bookWith(dict.addOns.pickupTitle)}
              />
            ) : null}
            {addOns.map((addOn) => {
              const name = pickText(addOn.name, locale);
              return (
                <ExtraCard
                  key={addOn.id}
                  title={name}
                  blurb={pickText(addOn.blurb, locale)}
                  photoUrl={addOn.photoUrl}
                  icon={addOn.icon}
                  fromLabel={dict.packages.from}
                  amountIdr={addOnFrom(addOn)}
                  unit={
                    addOn.pricing.kind === "flat" ? dict.addOns.unitBooking : dict.addOns.unitPerson
                  }
                  note={addOn.estimated ? dict.addOns.estimated : undefined}
                  href={bookHref}
                  actionLabel={bookWith(name)}
                />
              );
            })}
            <ExtraCard
              title={dict.stay.addOnTitle}
              blurb={dict.stay.addOnBlurb}
              photoUrl={stayAddOnPhoto}
              icon="BedDouble"
              fromLabel={dict.packages.from}
              amountIdr={null}
              unit=""
              freeLabel={`${dict.stay.addOnPrice} ${dict.stay.addOnPriceVia}`}
              href={href(locale, "stay")}
              actionLabel={dict.stay.addOnSeeRooms}
            />
          </Grid>
          <PriceNote href={whatsAppLink()} actionLabel={dict.addOns.contact}>
            {dict.addOns.note}
          </PriceNote>
        </Stack>
      </Container>
    </Section>
  );
}
