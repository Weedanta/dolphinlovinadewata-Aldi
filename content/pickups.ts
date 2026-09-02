import type { PickupArea } from "./types";

/** Everyone must be standing at the meeting point by 05:45. */
export const MEETING_MINUTES = 5 * 60 + 45;

/**
 * Lead times are driving time from each area to Lovina plus a short buffer.
 * Surcharges cover the driver, and are charged once per booking rather than
 * per person. Areas beyond Singaraja are our estimate pending the client's
 * own transport rate card.
 */
export const pickupAreas: PickupArea[] = [
  { id: "lovina", leadMinutes: 15, surchargeIdr: 0, estimated: false },
  { id: "kalibukbuk", leadMinutes: 15, surchargeIdr: 0, estimated: false },
  { id: "singaraja", leadMinutes: 30, surchargeIdr: 0, estimated: false },
  { id: "seririt", leadMinutes: 35, surchargeIdr: 100_000, estimated: true },
  { id: "munduk", leadMinutes: 60, surchargeIdr: 200_000, estimated: true },
  { id: "bedugul", leadMinutes: 90, surchargeIdr: 300_000, estimated: true },
  { id: "ubud", leadMinutes: 180, surchargeIdr: 600_000, estimated: true },
  { id: "canggu", leadMinutes: 210, surchargeIdr: 700_000, estimated: true },
  { id: "kuta", leadMinutes: 225, surchargeIdr: 750_000, estimated: true },
];

export const pickupById = (id: string) => pickupAreas.find((p) => p.id === id);

/** Minutes after midnight the driver knocks on your door. Can go negative. */
export const pickupMinutes = (area: PickupArea) =>
  MEETING_MINUTES - area.leadMinutes;
