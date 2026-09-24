import type { AddOn, Currency } from "@/content/types";
import { formatMoney } from "./currency";
import type { Dictionary } from "./i18n";
import { lowestRate } from "./pricing";

/**
 * Add-ons price three different ways, so the label has to say which one applies
 * rather than showing a bare number the traveller could misread as a total.
 */
export function addOnPriceLabel(
  addOn: AddOn,
  dict: Dictionary,
  currency: Currency,
  rate?: number,
): string {
  if (addOn.pricing.kind === "flat") {
    return `${formatMoney(addOn.pricing.priceIdr, currency, rate)} ${dict.addOns.perBooking}`;
  }
  if (addOn.pricing.kind === "perPerson") {
    return `${formatMoney(addOn.pricing.priceIdr, currency, rate)} ${dict.addOns.perPerson}`;
  }
  const from = lowestRate(addOn.pricing.tiers);
  return `${dict.packages.from} ${formatMoney(from, currency, rate)} ${dict.addOns.perPerson}`;
}

/**
 * The same price as `addOnPriceLabel`, split into the figure and its unit so a
 * card can set the figure large and the unit small beneath it.
 */
export function addOnPriceParts(
  addOn: AddOn,
  dict: Dictionary,
  currency: Currency,
  rate?: number,
): { from: boolean; amount: string; unit: string } {
  if (addOn.pricing.kind === "flat") {
    return {
      from: false,
      amount: formatMoney(addOn.pricing.priceIdr, currency, rate),
      unit: dict.addOns.unitBooking,
    };
  }
  if (addOn.pricing.kind === "perPerson") {
    return {
      from: false,
      amount: formatMoney(addOn.pricing.priceIdr, currency, rate),
      unit: dict.addOns.unitPerson,
    };
  }
  return {
    from: true,
    amount: formatMoney(lowestRate(addOn.pricing.tiers), currency, rate),
    unit: dict.addOns.unitPerson,
  };
}
