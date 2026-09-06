export type Locale = "id" | "en";
export type Currency = "IDR" | "USD";
export type BoatType = "sharing" | "private";

/**
 * A price band from the printed price list. `maxPax: null` means the band has
 * no upper bound, which is how the source expresses rows like "> 4 Persons".
 */
export type PriceTier = {
  minPax: number;
  maxPax: number | null;
  pricePerPersonIdr: number;
};

export type TourPackage = {
  id: string;
  boat: BoatType;
  /** Minutes on the water, used by the duration bar on the package card. */
  durationMinutes: number;
  tiers: PriceTier[];
  /** Keys into the include list, resolved per locale by the dictionary. */
  includes: string[];
  /** Keys into the exclude list, resolved per locale by the dictionary. */
  excludes?: string[];
  activities: string[];
};

export type AddOn = {
  id: string;
  /** per-person tiers, or a single flat charge for the whole booking */
  pricing:
    | { kind: "tiered"; tiers: PriceTier[] }
    | { kind: "flat"; priceIdr: number }
    | { kind: "perPerson"; priceIdr: number };
  /** True when the price is our estimate, not from the client's price list. */
  estimated: boolean;
  /** Add-on is only offered on these boat types. */
  boats: BoatType[];
  /**
   * The activity this add-on buys. When the chosen package already lists that
   * activity, the add-on is not offered, because the guest would be paying a
   * second time for something their trip already takes them to.
   */
  coversActivity?: string;
};

export type PickupArea = {
  id: string;
  /** Minutes before the 05:45 meeting time that the driver collects you. */
  leadMinutes: number;
  /** Extra transport charge for the whole booking, not per person. */
  surchargeIdr: number;
  estimated: boolean;
};

export type ItineraryBeat = {
  id: string;
  /** Minutes after midnight, so the ribbon can plot it without parsing. */
  atMinutes: number;
};
