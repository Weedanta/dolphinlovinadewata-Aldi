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

  it("applies a 7% markup when converting to USD", () => {
    // 100_000 IDR / 17_700 = 5.65. With 7% markup: (100_000 * 1.07) / 17_700 = 6.045 -> Math.ceil = 7
    expect(toDisplayUnits(100_000, "USD", RATE)).toBe(7);
    expect(Math.ceil(100_000 / RATE)).toBe(6);
  });

  it("always rounds fractional dollars up to the next integer (e.g. 3.2 becomes 4)", () => {
    // Exactly 3.2 USD equivalent
    const idrEquiv3Point2 = (3.2 * RATE) / 1.07;
    expect(toDisplayUnits(idrEquiv3Point2, "USD", RATE)).toBe(4);
    // 3.01 becomes 4
    const idrEquiv3Point01 = (3.01 * RATE) / 1.07;
    expect(toDisplayUnits(idrEquiv3Point01, "USD", RATE)).toBe(4);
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
