import type { ItineraryBeat } from "./types";

const at = (h: number, m: number) => h * 60 + m;

/** The seven beats printed on the client's itinerary card. */
export const itinerary: ItineraryBeat[] = [
  { id: "meet", atMinutes: at(5, 45) },
  { id: "depart", atMinutes: at(6, 0) },
  { id: "sunrise", atMinutes: at(6, 30) },
  { id: "swim", atMinutes: at(7, 30) },
  { id: "snorkel", atMinutes: at(8, 30) },
  { id: "meal", atMinutes: at(9, 30) },
  { id: "hotel", atMinutes: at(10, 30) },
];

/** The boat leaves at 06.00 every morning; the schedule cards start from it. */
export const DEPARTURE_MINUTES = at(6, 0);
