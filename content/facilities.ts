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
];

export const safety: FacilityEntry[] = [
  { id: "jacketEveryone", icon: "ShieldCheck" },
  { id: "capacityLimit", icon: "Users" },
  { id: "weatherCall", icon: "CloudSun" },
  { id: "distanceRule", icon: "Waves" },
];
