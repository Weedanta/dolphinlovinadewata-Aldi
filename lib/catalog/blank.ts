import type { AddOnInput, PackageInput, PickupInput } from "./validate";

/*
  The starting point of each "new" form. They are deliberately not valid yet:
  the operator has to write the names and pick an id, and the validators say so
  if they try to save before doing it. Everything with a sensible default (one
  open price band, active, at the end of the list) is filled in.
*/

/** One place past the current end, in the same steps of ten the reorder buttons use. */
export const nextSortOrder = (rows: { sortOrder: number }[]): number =>
  rows.reduce((top, row) => Math.max(top, row.sortOrder), 0) + 10;

export function blankPackage(sortOrder: number): PackageInput {
  return {
    id: "",
    boat: "private",
    durationMinutes: 120,
    durationMaxMinutes: 120,
    name: { id: "", en: "" },
    blurb: { id: "", en: "" },
    highlights: [],
    tiers: [{ minPax: 1, maxPax: null, pricePerPersonIdr: 100_000 }],
    includes: [],
    excludes: [],
    activities: [],
    photoPath: null,
    sortOrder,
    isActive: true,
  };
}

export function blankAddOn(sortOrder: number): AddOnInput {
  return {
    id: "",
    name: { id: "", en: "" },
    blurb: { id: "", en: "" },
    photoPath: null,
    icon: "Star",
    pricing: { kind: "perPerson", priceIdr: 25_000 },
    estimated: false,
    boats: ["sharing", "private"],
    sortOrder,
    isActive: true,
  };
}

export function blankPickup(sortOrder: number): PickupInput {
  return {
    id: "",
    name: "",
    photoPath: null,
    leadMinutes: 30,
    surchargeIdr: 0,
    estimated: false,
    onRequest: false,
    sortOrder,
    isActive: true,
  };
}
