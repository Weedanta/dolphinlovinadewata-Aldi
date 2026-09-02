import type { TourPackage } from "./types";

/**
 * Prices in IDR per person, from the client's printed price list.
 *
 * Source rows, for auditing:
 *   Sharing boat, sunrise    1 / 2-3 / 4-5 / >5      150k / 125k / 100k / 75k
 *   Private boat, sunrise    1 / 2 / 3 / 4 / >4      350k / 250k / 200k / 175k / 150k
 *   Private boat, all        1 / 2 / 3 / 4 / >4      550k / 400k / 350k / 300k / 275k
 *   Private boat, snorkel    1-2 / >2               150k / 100k        (1 hour)
 *   Private boat, swim       1-2 / >2               125k / 100k
 *
 * The last two are boxes on the same printed sheet, and the client sells them
 * as trips in their own right, so they are packages here rather than only the
 * add-on rows they used to be. They stay in `addons.ts` as well, because a
 * guest on the sunrise trip can still bolt either one onto that morning; what
 * decides which list a guest sees is whether their chosen package already
 * takes them there.
 *
 * The printed sheet gives no duration for the swim, so 2 hours is our reading:
 * the run out to the pods is the same run the sunrise trip makes.
 *
 * The sharing row is deliberately NOT transcribed as tiers. Its bands count
 * everyone on the boat, not everyone in your booking, and the boat is filled
 * by strangers we sell to separately, so the band a guest lands in is decided
 * after they have paid. Charging a solo traveller 150k and then sailing them
 * out with nine other people is the exact confusion this pricing caused.
 *
 * So the open trip is sold at one guaranteed rate, 75k, the price of a full
 * boat. Coming alone costs the same as coming with nine friends. When a
 * morning fails to fill, the shortfall is the operator's, not the guest's.
 * Private boats keep their tiers: there the party size really is the boat.
 */
export const packages: TourPackage[] = [
  {
    id: "sharing-sunrise",
    boat: "sharing",
    durationMinutes: 120,
    /** One band, open ended: the open trip rate does not move with party size. */
    tiers: [{ minPax: 1, maxPax: null, pricePerPersonIdr: 75_000 }],
    includes: ["ticket", "captain", "lifeJacket", "coffeeBreak"],
    activities: ["sunrise", "dolphins"],
  },
  {
    id: "private-sunrise",
    boat: "private",
    durationMinutes: 120,
    tiers: [
      { minPax: 1, maxPax: 1, pricePerPersonIdr: 350_000 },
      { minPax: 2, maxPax: 2, pricePerPersonIdr: 250_000 },
      { minPax: 3, maxPax: 3, pricePerPersonIdr: 200_000 },
      { minPax: 4, maxPax: 4, pricePerPersonIdr: 175_000 },
      { minPax: 5, maxPax: null, pricePerPersonIdr: 150_000 },
    ],
    includes: [
      "ticket",
      "privateBoat",
      "captain",
      "lifeJacket",
      "coffeeBreak",
      "meal",
      "hammock",
      "toilet",
      "shower",
      "flexibleDeparture",
    ],
    activities: ["sunrise", "dolphins"],
  },
  {
    id: "private-all",
    boat: "private",
    durationMinutes: 180,
    tiers: [
      { minPax: 1, maxPax: 1, pricePerPersonIdr: 550_000 },
      { minPax: 2, maxPax: 2, pricePerPersonIdr: 400_000 },
      { minPax: 3, maxPax: 3, pricePerPersonIdr: 350_000 },
      { minPax: 4, maxPax: 4, pricePerPersonIdr: 300_000 },
      { minPax: 5, maxPax: null, pricePerPersonIdr: 275_000 },
    ],
    includes: [
      "ticket",
      "privateBoat",
      "captain",
      "lifeJacket",
      "snorkelGear",
      "coffeeBreak",
      "meal",
      "hammock",
      "toilet",
      "shower",
      "flexibleDeparture",
    ],
    activities: ["sunrise", "dolphins", "swim", "snorkeling", "meal"],
  },
  {
    id: "private-swim",
    boat: "private",
    durationMinutes: 120,
    tiers: [
      { minPax: 1, maxPax: 2, pricePerPersonIdr: 125_000 },
      { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
    ],
    includes: [
      "ticket",
      "privateBoat",
      "captain",
      "lifeJacket",
      "coffeeBreak",
      "meal",
      "hammock",
      "toilet",
      "shower",
      "flexibleDeparture",
    ],
    activities: ["dolphins", "swim"],
  },
  {
    id: "private-snorkeling",
    boat: "private",
    durationMinutes: 60,
    tiers: [
      { minPax: 1, maxPax: 2, pricePerPersonIdr: 150_000 },
      { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
    ],
    includes: [
      "ticket",
      "privateBoat",
      "captain",
      "lifeJacket",
      "snorkelGear",
      "coffeeBreak",
      "meal",
      "hammock",
      "toilet",
      "shower",
      "flexibleDeparture",
    ],
    activities: ["snorkeling"],
  },
];

export const packageById = (id: string) => packages.find((p) => p.id === id);

export const packagesForBoat = (boat: TourPackage["boat"]) =>
  packages.filter((p) => p.boat === boat);
