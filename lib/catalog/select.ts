import type { AddOn, BoatType, Catalog, PickupArea, TourPackage } from "@/content/types";

/** The default trip is the complete package, when the operator still sells it. */
export const PREFERRED_DEFAULT_PACKAGE = "private-all";

/** Everyone must be standing at the meeting point by 05:45. */
export const MEETING_MINUTES = 5 * 60 + 45;

/** Minutes after midnight the driver knocks on your door. Can go negative. */
export const pickupMinutes = (area: Pick<PickupArea, "leadMinutes">) => MEETING_MINUTES - area.leadMinutes;

/** The operator's order first, then the id, so two rows sharing a position still sort the same everywhere. */
export const bySort = <T extends { sortOrder: number; id: string }>(a: T, b: T) =>
  a.sortOrder - b.sortOrder || a.id.localeCompare(b.id);

export const packageById = (c: Catalog, id: string) => c.packages.find((p) => p.id === id);
export const packagesForBoat = (c: Catalog, boat: BoatType) =>
  c.packages.filter((p) => p.boat === boat);
export const addOnById = (c: Catalog, id: string) => c.addOns.find((a) => a.id === id);
export const pickupById = (c: Catalog, id: string) => c.pickups.find((p) => p.id === id);

/** A remembered pickup area that has since been hidden or deleted counts as unanswered. */
export const resolvePickupId = (c: Catalog, id: string | null): string | null =>
  id && pickupById(c, id) ? id : null;

/**
 * The add-ons worth offering beside a chosen package: right boat, and not
 * something the package already does. Swimming with the pods is both a trip
 * you can book and an hour you can add to another trip, so without this the
 * all-activities package would offer to sell you its own swim a second time.
 */
export const addOnsForPackage = (c: Catalog, pkg: TourPackage): AddOn[] =>
  c.addOns
    .filter((a) => a.boats.includes(pkg.boat))
    .filter((a) => !a.coversActivity || !pkg.activities.includes(a.coversActivity));

export function defaultPackageId(c: Catalog): string {
  return (
    c.packages.find((p) => p.id === PREFERRED_DEFAULT_PACKAGE)?.id ?? c.packages[0]?.id ?? ""
  );
}

const allRates = (c: Catalog) =>
  c.packages.flatMap((p) => p.tiers.map((t) => t.pricePerPersonIdr));

export function cheapestRateIdr(c: Catalog): number {
  const rates = allRates(c);
  return rates.length ? Math.min(...rates) : 0;
}

export function rateRangeIdr(c: Catalog): { low: number; high: number } {
  const rates = allRates(c);
  return rates.length
    ? { low: Math.min(...rates), high: Math.max(...rates) }
    : { low: 0, high: 0 };
}
