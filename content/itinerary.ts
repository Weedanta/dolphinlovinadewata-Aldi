import type { ItineraryBeat } from "./types";

const at = (h: number, m: number) => h * 60 + m;

/**
 * The seven beats printed on the client's itinerary card.
 *
 * Each beat carries its own icon and a photograph. The five at sea are the
 * client's own. The two back on land (breakfast, the shower at base) are
 * Unsplash License stock, cropped to 720x540 WebP under 60 KB, because the
 * client has no picture of either. Swap them for real ones when they exist:
 *   breakfast.webp  unsplash.com/photos/YOy1bF0D7IQ
 *   shower.webp     unsplash.com/photos/U-qT8eTq6Do
 */
export const itinerary: ItineraryBeat[] = [
  { id: "meet", atMinutes: at(5, 45), icon: "MapPin", photo: "/photos/hero/slide-2-journey.jpg" },
  { id: "depart", atMinutes: at(6, 0), icon: "Ship", photo: "/photos/swimming/s4.jpg" },
  { id: "sunrise", atMinutes: at(6, 30), icon: "Sunrise", photo: "/photos/watching/w3.jpeg" },
  { id: "swim", atMinutes: at(7, 30), icon: "Waves", photo: "/photos/watching/w1.jpg" },
  { id: "snorkel", atMinutes: at(8, 30), icon: "Glasses", photo: "/photos/snorkeling/sn1.jpg" },
  { id: "meal", atMinutes: at(9, 30), icon: "UtensilsCrossed", photo: "/photos/itinerary/breakfast.webp" },
  { id: "hotel", atMinutes: at(10, 30), icon: "Hotel", photo: "/photos/itinerary/shower.webp" },
];

/** The boat leaves at 06.00 every morning; the schedule cards start from it. */
export const DEPARTURE_MINUTES = at(6, 0);
