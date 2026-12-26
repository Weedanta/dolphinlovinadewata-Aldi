"use client";

import { useSyncExternalStore } from "react";
import { getTodayString } from "@/lib/date";

/** A tab left open past midnight in Bali catches up within a minute. */
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}

/**
 * Today in Lovina, safe to read while rendering.
 *
 * `serverToday` is the day the server wrote into the HTML. Hydration has to
 * start from that same day: midnight in Bali can fall between the two, and
 * React leaves mismatched class names as the server wrote them, which is how
 * the calendar once kept its ring on yesterday. The live day takes over right
 * after hydration.
 */
export function useToday(serverToday: string): string {
  return useSyncExternalStore(subscribe, getTodayString, () => serverToday);
}
