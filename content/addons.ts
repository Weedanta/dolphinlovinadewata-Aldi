import type { AddOn, TourPackage } from "./types";

/**
 * Two of these come straight from the printed price list. The other three are
 * the extras the client asked for but never published a rate for, so they are
 * flagged `estimated` and surfaced in the UI as "confirm on WhatsApp".
 */
export const addOns: AddOn[] = [
  {
    id: "swimWithDolphin",
    pricing: {
      kind: "tiered",
      tiers: [
        { minPax: 1, maxPax: 2, pricePerPersonIdr: 125_000 },
        { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
      ],
    },
    estimated: false,
    boats: ["private"],
    coversActivity: "swim",
  },
  {
    id: "snorkeling",
    pricing: {
      kind: "tiered",
      tiers: [
        { minPax: 1, maxPax: 2, pricePerPersonIdr: 150_000 },
        { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
      ],
    },
    estimated: false,
    boats: ["private"],
    coversActivity: "snorkeling",
  },
  {
    id: "underwaterCamera",
    pricing: { kind: "flat", priceIdr: 150_000 },
    estimated: true,
    boats: ["sharing", "private"],
  },
  {
    id: "privateCar",
    pricing: { kind: "flat", priceIdr: 250_000 },
    estimated: true,
    boats: ["sharing", "private"],
  },
  {
    id: "breakfast",
    pricing: { kind: "perPerson", priceIdr: 50_000 },
    estimated: true,
    boats: ["sharing", "private"],
  },
];

export const addOnById = (id: string) => addOns.find((a) => a.id === id);

export const addOnsForBoat = (boat: "sharing" | "private") =>
  addOns.filter((a) => a.boats.includes(boat));

/**
 * The add-ons worth offering beside a chosen package: right boat, and not
 * something the package already does. Swimming with the pods is both a trip
 * you can book and an hour you can add to another trip, so without this the
 * all-activities package would offer to sell you its own swim a second time.
 */
export const addOnsForPackage = (pkg: TourPackage) =>
  addOnsForBoat(pkg.boat).filter(
    (a) => !a.coversActivity || !pkg.activities.includes(a.coversActivity),
  );
