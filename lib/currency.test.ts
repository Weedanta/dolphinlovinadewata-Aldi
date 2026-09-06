import { describe, expect, it } from "vitest";
import { formatMoney, toDisplayUnits } from "./currency";

const RATE = 17_700;

describe("toDisplayUnits", () => {
  it("never prices a trip lower in dollars than in rupiah", () => {
    // The bug this guards: Rp25.000 is $1.41, and rounding to nearest printed
    // "$1", so the dollar menu read cheaper than the rupiah one.
    expect(toDisplayUnits(25_000, "USD", RATE)).toBe(2);
    for (const idr of [25_000, 100_000, 125_000, 150_000, 250_000, 400_000, 700_000]) {
      expect(toDisplayUnits(idr, "USD", RATE) * RATE).toBeGreaterThanOrEqual(idr);
    }
  });

  it("leaves rupiah exactly as charged", () => {
    expect(toDisplayUnits(25_000, "IDR", RATE)).toBe(25_000);
  });
});

describe("formatMoney", () => {
  it("writes each currency the way its readers do", () => {
    expect(formatMoney(25_000, "IDR", RATE)).toBe("Rp25.000");
    expect(formatMoney(25_000, "USD", RATE)).toBe("$2");
  });
});
