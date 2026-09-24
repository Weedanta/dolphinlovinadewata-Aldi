import type { GlyphName } from "@/components/atoms/Glyph";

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

/** The four things a trip can do. Add-on rules key off these, so the set is closed. */
export const ACTIVITIES = ["sunrise", "dolphins", "swim", "snorkeling"] as const;
export type Activity = (typeof ACTIVITIES)[number];

/** Text an operator writes once per language. */
export type LocalizedText = { id: string; en: string };

export type TourPackage = {
  id: string;
  boat: BoatType;
  /** Minutes on the water, used by the duration bar on the package card. */
  durationMinutes: number;
  /**
   * The long end of the trip, for sheets that quote a range ("±2–3 jam").
   * Equal to durationMinutes when the trip has one length.
   */
  durationMaxMinutes: number;
  name: LocalizedText;
  blurb: LocalizedText;
  /** Two or three short points the package card lists under its blurb. */
  highlights: LocalizedText[];
  tiers: PriceTier[];
  includes: LocalizedText[];
  excludes: LocalizedText[];
  activities: Activity[];
  /** Public URL of the card photo, or null when the package has none. */
  photoUrl: string | null;
  sortOrder: number;
  isActive: boolean;
};

/** The icons an operator can give an add-on that has no photo. */
export const ADD_ON_ICONS = [
  "Star",
  "Camera",
  "UtensilsCrossed",
  "Coffee",
  "Croissant",
  "Fish",
  "Waves",
  "Glasses",
  "LifeBuoy",
  "Sailboat",
  "Sunrise",
  "TreePalm",
  "Car",
] as const;
export type AddOnIcon = (typeof ADD_ON_ICONS)[number];

export type AddOn = {
  id: string;
  name: LocalizedText;
  blurb: LocalizedText;
  /** Public URL of the card photo, or null when the add-on shows its icon. */
  photoUrl: string | null;
  icon: AddOnIcon;
  sortOrder: number;
  isActive: boolean;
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
  coversActivity?: Activity;
};

export type PickupArea = {
  id: string;
  /** A proper noun, so one spelling serves both languages. */
  name: string;
  /** Public URL of a photo of the area, or null when it has none. */
  photoUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  /** Minutes before the 05:45 meeting time that the driver collects you. */
  leadMinutes: number;
  /** Extra transport charge for the whole booking, not per person. */
  surchargeIdr: number;
  estimated: boolean;
  /**
   * An area with no set time or fee ("Area Lainnya"): the guest is told we
   * confirm both on WhatsApp, and leadMinutes and surchargeIdr are ignored.
   */
  onRequest: boolean;
};

/** Everything an operator edits from the admin panel, as the site reads it. */
export type Catalog = {
  packages: TourPackage[];
  addOns: AddOn[];
  pickups: PickupArea[];
};

export type ItineraryBeat = {
  id: string;
  /** Minutes after midnight, so the ribbon can plot it without parsing. */
  atMinutes: number;
  icon: GlyphName;
  /** A photograph of this moment, when the client has one. */
  photo?: string;
};
