import type { ItineraryBeat } from "./types";

const at = (h: number, m: number) => h * 60 + m;

/**
 * The seven beats printed on the client's itinerary card.
 *
 * Each beat carries its own icon and a photograph, optimized as 720x540 WebP
 * for high Lighthouse performance and fast delivery.
 */
export const itinerary: ItineraryBeat[] = [
  { id: "meet", atMinutes: at(5, 45), icon: "MapPin", photo: "/photos/perjalanan/tiba-di-titik-kumpul.webp" },
  { id: "depart", atMinutes: at(6, 0), icon: "Ship", photo: "/photos/perjalanan/kapal-berangkat.webp" },
  { id: "sunrise", atMinutes: at(6, 30), icon: "Sunrise", photo: "/photos/watching/w4.jpeg" },
  { id: "swim", atMinutes: at(7, 30), icon: "Waves", photo: "/photos/perjalanan/matahari-terbit.webp" },
  { id: "snorkel", atMinutes: at(8, 30), icon: "Glasses", photo: "/photos/perjalanan/snorkeling-di-terumbu-karang.webp" },
  { id: "meal", atMinutes: at(9, 30), icon: "UtensilsCrossed", photo: "/photos/perjalanan/kembali-ke-darat.webp" },
  { id: "hotel", atMinutes: at(10, 30), icon: "Hotel", photo: "/photos/perjalanan/kembali-ke-hotel.webp" },
];

/** The boat leaves at 06.00 every morning; the schedule cards start from it. */
export const DEPARTURE_MINUTES = at(6, 0);
