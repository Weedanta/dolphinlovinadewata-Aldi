import { describe, expect, it } from "vitest";
import { clockParts, formatClock, formatMoney, toDisplayUnits } from "./currency";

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

describe("formatClock", () => {
  it("marks every morning time AM, as the client asked", () => {
    expect(formatClock(5 * 60 + 45)).toBe("05.45 AM");
    expect(formatClock(6 * 60)).toBe("06.00 AM");
    expect(formatClock(11 * 60 + 30)).toBe("11.30 AM");
  });

  it("stays a true twelve hour clock either side of the morning", () => {
    expect(formatClock(0)).toBe("12.00 AM");
    expect(formatClock(12 * 60 + 15)).toBe("12.15 PM");
    expect(formatClock(14 * 60)).toBe("02.00 PM");
  });

  it("wraps past midnight backwards", () => {
    expect(formatClock(-30)).toBe("11.30 PM");
  });

  it("splits the figure from its meridiem for typesetting", () => {
    expect(clockParts(4 * 60 + 50)).toEqual({ time: "04.50", meridiem: "AM" });
  });
});
