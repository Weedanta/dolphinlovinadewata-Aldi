import { ActionLink } from "@/components/atoms/ActionLink";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import { IncludeItem } from "@/components/molecules/IncludeItem";
import { PackagePhoto } from "@/components/molecules/PackagePhoto";
import { PriceTierRow } from "@/components/molecules/PriceTierRow";
import { TimeCardRow } from "@/components/organisms/TimeCardRow";
import { DEPARTURE_MINUTES } from "@/content/itinerary";
import type { Currency, Locale, TourPackage } from "@/content/types";
import { pickText } from "@/lib/catalog/text";
import { formatDuration } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
import { isFlatRate, lowestRate } from "@/lib/pricing";
import { bookingHref } from "@/lib/routes";

/*
  The card used to draw the trip as a lit stretch of a 04.30 to 11.00 axis. It
  asked the reader to measure a bar to learn something the two clock times say
  outright, so it prints the two clock times instead and leaves the total in
  words underneath.
*/

export function PackageCard({
  pkg,
  dict,
  locale,
  currency,
}: {
  pkg: TourPackage;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
}) {
  const name = pickText(pkg.name, locale);
  const blurb = pickText(pkg.blurb, locale);
  // The open trip charges one rate, so it prints a price rather than a floor
  // with a band table under it. A table holding a single row reads as a table
  // that lost its other rows, and sends the reader looking for the catch.
  const flat = isFlatRate(pkg.tiers);

  return (
    <Surface
      as="article"
      tone="paper"
      padding="lg"
      bezel
      interactive
      className="h-full"
    >
      <Stack gap="lg" className="h-full">
        {/*
          The photo heads the card. Two packages can share a name (the same
          sunrise trip is sold on both boats), so the alt names the boat too.
        */}
        {pkg.photoUrl ? (
          <PackagePhoto
            src={pkg.photoUrl}
            alt={`${name}, ${
              pkg.boat === "sharing" ? dict.packages.sharingTab : dict.packages.privateTab
            }`}
            ratio="card"
          />
        ) : null}

        <Stack gap="sm">
          <h3 className="font-display text-[1.7rem] font-bold leading-[1.08] text-balance">
            {name}
          </h3>
          <p className="text-[14.5px] font-normal leading-relaxed text-ink-soft">{blurb}</p>
        </Stack>

        <Stack gap="xs">
          <TimeCardRow
            entries={[
              {
                id: "depart",
                atMinutes: DEPARTURE_MINUTES,
                label: dict.schedule.departure,
              },
              {
                id: "back",
                atMinutes: DEPARTURE_MINUTES + pkg.durationMinutes,
                label: dict.schedule.back,
              },
            ]}
          />
          <Cluster gap="xs" align="center">
            <Glyph name="Clock" size={14} className="opacity-55" />
            <span className="text-xs font-normal opacity-70">
              {dict.packages.duration}:{" "}
              {formatDuration(pkg.durationMinutes, locale, pkg.durationMaxMinutes)}
            </span>
          </Cluster>
        </Stack>

        <Stack gap="xs">
          <Cluster gap="xs" align="baseline">
            {flat ? null : (
              <span className="text-sm font-normal opacity-65">{dict.packages.from}</span>
            )}
            {/*
              The one figure the card exists to deliver, so it is the one thing
              on it wearing the accent. Everything around it -- the name, the
              blurb, the clock plates -- stays ink and sand, which is what lets
              a single blue number be found without hunting.
            */}
            <Price
              amountIdr={lowestRate(pkg.tiers)}
              currency={currency}
              size="md"
              className="text-tide font-bold"
            />
            <span className="text-sm font-normal opacity-65">{dict.packages.perPerson}</span>
          </Cluster>
          {flat ? (
            <span className="text-xs font-normal text-ink-soft">
              {dict.packages.flatRate}
            </span>
          ) : null}
        </Stack>

        {flat ? null : (
          <Stack gap="xs">
            <Stack gap="none" as="ul">
              {pkg.tiers.map((tier) => (
                <PriceTierRow
                  key={`${tier.minPax}-${tier.maxPax ?? "up"}`}
                  tier={tier}
                  dict={dict}
                  currency={currency}
                />
              ))}
            </Stack>
          </Stack>
        )}

        <Stack gap="xs">
          {/* Bold and in capitals, as the client revision sets it. */}
          <p className="text-[12.5px] font-bold tracking-[0.06em] text-ink">
            {dict.packages.includesTitle}
          </p>
          <Stack gap="xs" as="ul">
            {pkg.includes.map((item, index) => (
              <IncludeItem key={`${index}-${item.id}`} variant="include">
                {pickText(item, locale)}
              </IncludeItem>
            ))}
          </Stack>
        </Stack>

        {pkg.excludes && pkg.excludes.length > 0 ? (
          <Stack gap="xs">
            <p className="text-[12.5px] font-bold tracking-[0.06em] text-ink">
              {dict.packages.excludesTitle}
            </p>
            <Stack gap="xs" as="ul">
              {pkg.excludes.map((item, index) => (
                <IncludeItem key={`${index}-${item.id}`} variant="exclude">
                  {pickText(item, locale)}
                </IncludeItem>
              ))}
            </Stack>
          </Stack>
        ) : null}

        {/*
          The id rides along, so pressing this lands on the booking page with
          this trip already chosen. Without it the reader arrived at whatever
          the builder happened to default to and had to pick again.

          Filled rather than outlined. Tide is the site's only filled colour and
          filling something is how the site says "act", which is exactly what
          this control is: the act the whole card is built to reach. As an
          outline it sat at the foot of the card looking like a disabled field.
        */}
        <ActionLink
          href={bookingHref(locale, pkg.id)}
          variant="primary"
          icon="ArrowRight"
          className="mt-auto w-full font-medium"
        >
          {dict.packages.select}
        </ActionLink>
      </Stack>
    </Surface>
  );
}
