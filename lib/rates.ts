import { site } from "@/content/site";

/**
 * The live rupiah to dollar rate.
 *
 * Rupiah is what the boat actually charges. The dollar figure exists only so a
 * foreign visitor can orient themselves, which is exactly why it should not be
 * a number frozen into the repository a year ago: a stale rate quietly makes
 * the trip look cheaper or dearer than it is.
 *
 * exchangerate-api's open endpoint needs no key and updates once a day, so the
 * response is cached for twelve hours. Asking with dollars as the base returns
 * rupiah per dollar as a whole number, which is far more precise than inverting
 * the six decimal places the rupiah-based response comes back with.
 *
 * Every failure path falls back to the rate in content/site.ts. A page that
 * renders a slightly old dollar figure is fine. A page that fails to render
 * because a currency service is down is not.
 */
const ENDPOINT = "https://open.er-api.com/v6/latest/USD";

export async function getUsdRate(): Promise<number> {
  try {
    // No AbortSignal here on purpose: passing one opts the request out of the
    // Next data cache, which is the whole mechanism keeping this to one call
    // every twelve hours instead of one per render.
    const response = await fetch(ENDPOINT, { next: { revalidate: 43_200 } });
    if (!response.ok) {
      warn(`responded ${response.status}`);
      return site.usdRate;
    }

    const data: unknown = await response.json();
    const rate =
      typeof data === "object" && data !== null
        ? (data as { rates?: Record<string, unknown> }).rates?.IDR
        : undefined;

    // A plausibility guard, because a garbled response is worse than a stale
    // one: it would silently reprice every figure on the site.
    if (typeof rate !== "number" || !Number.isFinite(rate) || rate < 5_000 || rate > 60_000) {
      warn(`implausible rate ${String(rate)}`);
      return site.usdRate;
    }
    return rate;
  } catch (error) {
    warn(error instanceof Error ? error.message : "unknown error");
    return site.usdRate;
  }
}

/**
 * Falling back is fine. Falling back silently is not: a stale dollar figure
 * looks exactly like a fresh one, so the only way anyone finds out is if the
 * build says so.
 */
function warn(reason: string) {
  console.warn(`[rates] using the fallback rate ${site.usdRate}: ${reason}`);
}
