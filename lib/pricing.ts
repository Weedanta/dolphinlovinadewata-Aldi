import type { Catalog, PriceTier } from "@/content/types";
import { addOnById, packageById, pickupById } from "./catalog/select";
import { shiftDate } from "./date";

export type Selection = {
  /** Tour date in ISO format YYYY-MM-DD. */
  date?: string | null;
  packageId: string;
  pax: number;
  /** Children aged 0 to 5 travel free and are excluded from every tier. */
  freeChildren: number;
  addOnIds: string[];
  /** Custom units per add-on (e.g. breakfast portions). Defaults to pax when omitted. */
  addOnUnits?: Record<string, number>;
  /**
   * When the guest wants to check in to one of the rooms, counted from the trip
   * rather than asked as a date. Null or missing means no room. It carries no
   * price, so it never reaches the quote: the rate is answered in the chat.
   */
  stay?: StayCheckIn | null;
  pickupId: string | null;
  /**
   * Whether we are collecting the guest, or they are making their own way to
   * the meeting point. The two are not the same as a missing area: a guest who
   * drives themselves has answered step one, they simply owe no transfer.
   */
  pickupMode: PickupMode;
};

export type PickupMode = "pickup" | "self";

/** The night before the trip (H-1), or the day of the trip itself. */
export type StayCheckIn = "before" | "tripDay";

/** The check-in date a choice works out to, or null while no trip date is set. */
export function stayCheckInDate(selection: Selection): string | null {
  if (!selection.stay || !selection.date) return null;
  return selection.stay === "before" ? shiftDate(selection.date, -1) : selection.date;
}

/** True once a tour date is selected. */
export function hasDateAnswer(selection: Selection): boolean {
  return Boolean(selection.date);
}

/** True once pickup step is answered: an area chosen, or the guest coming alone. */
export function hasPickupAnswer(selection: Selection): boolean {
  return selection.pickupMode === "self" || Boolean(selection.pickupId);
}

export type QuoteLine = {
  id: string;
  /** Number of chargeable people this line covers, or 1 for flat charges. */
  units: number;
  unitPriceIdr: number;
  totalIdr: number;
  estimated: boolean;
};

export type Quote = {
  lines: QuoteLine[];
  chargeablePax: number;
  totalIdr: number;
  /** True when any line uses a price we estimated rather than published. */
  hasEstimates: boolean;
};

/**
 * Finds the band a party size falls into. Bands are inclusive on both ends and
 * `maxPax: null` means open ended. Returns null when pax is below the first
 * band, which callers treat as "no price yet" rather than free.
 */
export function resolveTier(pax: number, tiers: PriceTier[]): PriceTier | null {
  if (pax < 1) return null;
  for (const tier of tiers) {
    const aboveFloor = pax >= tier.minPax;
    const belowCeiling = tier.maxPax === null || pax <= tier.maxPax;
    if (aboveFloor && belowCeiling) return tier;
  }
  return null;
}

/** Chargeable heads: everyone aged six and over. */
export function chargeablePax(selection: Selection): number {
  return Math.max(0, selection.pax - selection.freeChildren);
}

export function quote(selection: Selection, catalog: Catalog): Quote {
  const lines: QuoteLine[] = [];
  const pax = chargeablePax(selection);

  const pkg = packageById(catalog, selection.packageId);
  if (pkg && pax > 0) {
    const tier = resolveTier(pax, pkg.tiers);
    if (tier) {
      lines.push({
        id: `package:${pkg.id}`,
        units: pax,
        unitPriceIdr: tier.pricePerPersonIdr,
        totalIdr: tier.pricePerPersonIdr * pax,
        estimated: false,
      });
    }
  }

  for (const addOnId of selection.addOnIds) {
    const addOn = addOnById(catalog, addOnId);
    if (!addOn) continue;

    if (addOn.pricing.kind === "flat") {
      lines.push({
        id: `addon:${addOn.id}`,
        units: 1,
        unitPriceIdr: addOn.pricing.priceIdr,
        totalIdr: addOn.pricing.priceIdr,
        estimated: addOn.estimated,
      });
      continue;
    }

    if (pax < 1) continue;

    const customUnits = selection.addOnUnits?.[addOn.id];
    const units = typeof customUnits === "number" && customUnits > 0 ? customUnits : pax;

    const unitPrice =
      addOn.pricing.kind === "perPerson"
        ? addOn.pricing.priceIdr
        : (resolveTier(units, addOn.pricing.tiers)?.pricePerPersonIdr ?? 0);

    if (unitPrice > 0) {
      lines.push({
        id: `addon:${addOn.id}`,
        units,
        unitPriceIdr: unitPrice,
        totalIdr: unitPrice * units,
        estimated: addOn.estimated,
      });
    }
  }

  // Guarded on the mode as well as the id, so a guest who switches to driving
  // themselves is never billed for a transfer by a pickup id left behind.
  const pickup =
    selection.pickupMode === "pickup" && selection.pickupId
      ? pickupById(catalog, selection.pickupId)
      : null;
  if (pickup && pickup.surchargeIdr > 0) {
    lines.push({
      id: `pickup:${pickup.id}`,
      units: 1,
      unitPriceIdr: pickup.surchargeIdr,
      totalIdr: pickup.surchargeIdr,
      estimated: pickup.estimated,
    });
  }

  return {
    lines,
    chargeablePax: pax,
    totalIdr: lines.reduce((sum, line) => sum + line.totalIdr, 0),
    hasEstimates: lines.some((line) => line.estimated) || Boolean(pickup?.onRequest),
  };
}

/** Cheapest per-person rate in a package, used for "from" labels. */
export function lowestRate(tiers: PriceTier[]): number {
  return tiers.reduce(
    (low, tier) => Math.min(low, tier.pricePerPersonIdr),
    Number.POSITIVE_INFINITY,
  );
}

/**
 * True when a package charges one rate no matter how many people book, which
 * is how the open trip is sold: the boat is filled by other guests, so the
 * party size in front of us decides nothing. Callers use it to print a plain
 * price instead of a "from" price with a band table under it, because a table
 * with one row in it invites the reader to hunt for the rows that are missing.
 */
export function isFlatRate(tiers: PriceTier[]): boolean {
  return tiers.length === 1 && tiers[0].minPax <= 1 && tiers[0].maxPax === null;
}
