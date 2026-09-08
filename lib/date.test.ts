import { describe, expect, it } from "vitest";
import {
  formatDisplayDate,
  formatMonthYear,
  formatShortDate,
  getCalendarGrid,
  getQuickPresets,
  getTodayString,
  getTomorrowString,
  isPastDate,
  isToday,
  parseISODate,
  toISODateString,
} from "./date";

describe("date utils", () => {
  it("formats date to ISO string correctly", () => {
    const d = new Date(2026, 8, 8); // Sep 8, 2026
    expect(toISODateString(d)).toBe("2026-09-08");
  });

  it("parses ISO date string correctly", () => {
    expect(parseISODate("2026-09-08")).toEqual({
      year: 2026,
      month: 9,
      day: 8,
    });
  });

  it("identifies past and today dates correctly", () => {
    const today = "2026-09-08";
    expect(isToday("2026-09-08", today)).toBe(true);
    expect(isToday("2026-09-09", today)).toBe(false);

    expect(isPastDate("2026-09-07", today)).toBe(true);
    expect(isPastDate("2026-09-08", today)).toBe(false);
    expect(isPastDate("2026-09-09", today)).toBe(false);
  });

  it("formats display dates for id and en locales", () => {
    // 2026-09-08 is Tuesday
    expect(formatDisplayDate("2026-09-08", "id")).toBe(
      "Selasa, 8 September 2026",
    );
    expect(formatDisplayDate("2026-09-08", "en")).toBe(
      "Tuesday, September 8, 2026",
    );
  });

  it("formats short dates for id and en locales", () => {
    expect(formatShortDate("2026-09-08", "id")).toBe("Sel, 8 Sep 2026");
    expect(formatShortDate("2026-09-08", "en")).toBe("Tue, Sep 8, 2026");
  });

  it("formats month and year header", () => {
    expect(formatMonthYear(2026, 8, "id")).toBe("September 2026");
    expect(formatMonthYear(2026, 8, "en")).toBe("September 2026");
    expect(formatMonthYear(2026, 0, "id")).toBe("Januari 2026");
    expect(formatMonthYear(2026, 0, "en")).toBe("January 2026");
  });

  it("generates calendar grid with multiple of 7 cells", () => {
    const grid = getCalendarGrid(2026, 8, "2026-09-08"); // Sep 2026
    expect(grid.length % 7).toBe(0);

    const septDays = grid.filter((c) => c.isCurrentMonth);
    expect(septDays.length).toBe(30);

    const day8 = grid.find((c) => c.dateString === "2026-09-08");
    expect(day8).toBeDefined();
    expect(day8?.isToday).toBe(true);
    expect(day8?.isPast).toBe(false);

    const day7 = grid.find((c) => c.dateString === "2026-09-07");
    expect(day7?.isPast).toBe(true);
  });

  it("returns tomorrow date string", () => {
    const today = getTodayString();
    const tomorrow = getTomorrowString();
    expect(tomorrow > today).toBe(true);
  });

  it("generates quick presets with valid ISO strings", () => {
    const presetsId = getQuickPresets("id");
    expect(presetsId).toHaveLength(3);
    expect(presetsId.map((p) => p.id)).toEqual(["tomorrow", "inTwoDays", "weekend"]);
    expect(presetsId[0].label).toBe("Besok");

    const presetsEn = getQuickPresets("en");
    expect(presetsEn[0].label).toBe("Tomorrow");
  });
});
