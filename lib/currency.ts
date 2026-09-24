import { site } from "@/content/site";
import type { Currency } from "@/content/types";

/**
 * Converts a rupiah amount into whole display units for the chosen currency.
 * Rupiah passes through untouched, because rupiah is what is actually charged.
 * Dollars are rounded to whole units: the rate is indicative, and cents would
 * imply a precision we do not have.
 *
 * The dollar figure always rounds *up*, never to nearest. Rounding to nearest
 * quietly undercuts the rupiah price a guest will actually be asked for: the
 * Rp25.000 breakfast divided by a 17.700 rate is $1.41, which read as "$1" and
 * made the dollar column look like a cheaper menu than the rupiah one. Rounding
 * up means the dollar figure is never less than what is charged, so the worst
 * case is a guest who paid a few thousand rupiah less than they expected.
 *
 * The rate is passed in rather than read from a constant so the live figure
 * fetched in lib/rates.ts can reach every price on the page. The fallback keeps
 * the pure functions usable from a test without a network.
 */
export function toDisplayUnits(
  amountIdr: number,
  currency: Currency,
  rate: number = site.usdRate,
): number {
  return currency === "USD" ? Math.ceil(amountIdr / rate) : amountIdr;
}

/** Formats a value that is already in display units. */
export function formatUnits(value: number, currency: Currency): string {
  return currency === "USD"
    ? `$${value.toLocaleString("en-US")}`
    : `Rp${value.toLocaleString("id-ID")}`;
}

/**
 * Rupiah is written with dots as thousand separators and no decimals, which is
 * how the client's printed price list reads.
 */
export function formatMoney(
  amountIdr: number,
  currency: Currency,
  rate: number = site.usdRate,
): string {
  return formatUnits(toDisplayUnits(amountIdr, currency, rate), currency);
}

/** Clock label from minutes after midnight, wrapping past midnight backwards. */
export function formatClock(minutes: number): string {
  const wrapped = ((minutes % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}.${String(m).padStart(2, "0")}`;
}

const hoursLabel = (minutes: number) => {
  const hours = minutes / 60;
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1);
};

/** "±2 jam", or "±2–3 jam" when the trip is quoted as a range. */
export function formatDuration(minutes: number, locale: "id" | "en", maxMinutes = minutes): string {
  const value =
    maxMinutes > minutes ? `${hoursLabel(minutes)}–${hoursLabel(maxMinutes)}` : hoursLabel(minutes);
  return locale === "id" ? `±${value} jam` : `±${value} hours`;
}
