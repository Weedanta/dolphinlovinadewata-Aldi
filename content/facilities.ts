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
 * The four the hero leads with, and the reason it can lead with them.
 *
 * Three of these four are true of every guest on the water, including the one
 * paying the 75k open trip rate, which is what lets them sit beside that
 * figure without qualifying it away in a footnote. The fourth, the shower, is
 * a fact about the basecamp rather than a line in any package, and its copy
 * says so.
 *
 * Pickup is the one that needs its condition carried in the label itself:
 * it is free around Lovina and charged from Seririt outward (see
 * `pickups.ts`), so the label reads "around Lovina" and never just "pickup".
 */
export const heroHighlights: FacilityEntry[] = [
  { id: "pickup", icon: "Car" },
  { id: "shower", icon: "ShowerHead" },
  { id: "lifeJacket", icon: "LifeBuoy" },
  { id: "coffeeBreak", icon: "Coffee" },
];
