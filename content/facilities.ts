import type { GlyphName } from "@/components/atoms/Glyph";

/**
 * Keys resolve to copy in the dictionaries. Icon names are typed against the
 * Glyph map, so a name that does not exist fails the build rather than
 * throwing in the browser.
 */
type FacilityEntry = { id: string; icon: GlyphName };

export const facilities: FacilityEntry[] = [
  { id: "privateBoat", icon: "Sailboat" },
  { id: "captain", icon: "Anchor" },
  { id: "lifeJacket", icon: "LifeBuoy" },
  { id: "snorkelGear", icon: "Glasses" },
  { id: "hammock", icon: "TreePalm" },
  { id: "coffeeBreak", icon: "Coffee" },
  /*
    The two ashore, which close the morning and so close the row. They were
    always part of the trip but only ever appeared inside a package's list of
    inclusions, so a reader who stopped at this band never learned about them.
  */
  { id: "shower", icon: "ShowerHead" },
  { id: "meal", icon: "UtensilsCrossed" },
];

export const safety: FacilityEntry[] = [
  { id: "jacketEveryone", icon: "ShieldCheck" },
  { id: "capacityLimit", icon: "Users" },
  { id: "weatherCall", icon: "CloudSun" },
  { id: "distanceRule", icon: "Waves" },
];

/**
 * The four the hero leads with, in the order the client asked for them:
 * pickup, coffee break, the meal, then the bathroom ashore.
 *
 * This list is the client's own, so it is a content decision rather than a
 * design one — do not reorder it or swap an entry for a different facility
 * without them. The life jacket moved out of the hero with this revision; it
 * still reads on the safety band (`safety`) and in every package's inclusions.
 *
 * The labels are deliberately unqualified. Pickup is free around Lovina and
 * charged from Seririt outward, and the meal is an add-on rather than a line
 * in the 75k open trip — both conditions are read in full on the pricing page
 * and in `pickups.ts`, not squeezed into a hero label.
 */
export const heroHighlights: FacilityEntry[] = [
  { id: "pickup", icon: "Car" },
  { id: "coffeeBreak", icon: "Coffee" },
  { id: "meal", icon: "UtensilsCrossed" },
  { id: "shower", icon: "ShowerHead" },
];
