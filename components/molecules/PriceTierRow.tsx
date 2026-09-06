import { Price } from "@/components/atoms/Price";
import type { Currency, PriceTier } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * Renders a band label the way the printed price list writes it, with the
 * noun agreeing with the number and the range word coming from the dictionary
 * rather than being hardcoded English.
 */
export function tierLabel(tier: PriceTier, dict: Dictionary): string {
  const noun = (count: number) =>
    count === 1 ? dict.packages.person : dict.packages.people;

  if (tier.maxPax === null) return `${tier.minPax} ${dict.packages.personPlus}`;
  if (tier.minPax === tier.maxPax) return `${tier.minPax} ${noun(tier.minPax)}`;
  return `${tier.minPax} ${dict.packages.rangeTo} ${tier.maxPax} ${noun(tier.maxPax)}`;
}

export function PriceTierRow({
  tier,
  dict,
  currency,
  highlighted = false,
}: {
  tier: PriceTier;
  dict: Dictionary;
  currency: Currency;
  highlighted?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex items-baseline justify-between gap-4 border-b border-current/10 py-2.5 last:border-b-0",
        highlighted && "font-medium",
      )}
    >
      <span
        className={cn("text-sm font-normal", highlighted ? "opacity-100 font-medium" : "opacity-70")}
      >
        {tierLabel(tier, dict)}
      </span>
      {/*
        The figure carries the colour, the band label does not. A tier table is
        read down its right hand edge -- the reader is looking for the row their
        party size lands in and then the number beside it -- so the numbers are
        the column that has to be scannable. Set in ink like the labels, the
        whole table read as one grey block and the client called it dead.
      */}
      <Price
        amountIdr={tier.pricePerPersonIdr}
        currency={currency}
        size="sm"
        className="text-tide font-bold"
      />
    </li>
  );
}
