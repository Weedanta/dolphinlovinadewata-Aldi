import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  addDays,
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

/*
  Lovina is UTC+8, so from 16:00 to midnight UTC it is already tomorrow there.
  The server runs on UTC and the visitor can be anywhere, and every one of them
  has to be told the same day.
*/
describe.each(["UTC", "Asia/Makassar", "America/Los_Angeles", "Pacific/Kiritimati"])(
  "the day in Lovina, on a machine set to %s",
  (timeZone) => {
    const at = (instant: string) => vi.setSystemTime(new Date(instant));
    const presetDates = () => getQuickPresets("en").map((p) => p.dateString);

    beforeEach(() => {
      vi.stubEnv("TZ", timeZone);
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllEnvs();
    });

    it("really runs on that machine clock", () => {
      expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe(timeZone);
    });

    it("is still the 26th one second before midnight in Bali", () => {
      at("2026-12-26T15:59:59Z");
      expect(getTodayString()).toBe("2026-12-26");
      expect(getTomorrowString()).toBe("2026-12-27");
      expect(isPastDate("2026-12-26")).toBe(false);
    });

    it("turns to the 27th at midnight in Bali, not at midnight UTC", () => {
      at("2026-12-26T16:00:00Z");
      expect(getTodayString()).toBe("2026-12-27");
      expect(getTomorrowString()).toBe("2026-12-28");
      expect(isToday("2026-12-27")).toBe(true);
      expect(isPastDate("2026-12-26")).toBe(true);

      at("2026-12-27T00:00:00Z");
      expect(getTodayString()).toBe("2026-12-27");
    });

    it("agrees between the ring, the disabled days and the chips at 02:40 in Bali", () => {
      at("2026-12-26T18:40:00Z");
      const grid = getCalendarGrid(2026, 11);
      expect(grid.filter((c) => c.isToday).map((c) => c.dateString)).toEqual([
        "2026-12-27",
      ]);
      expect(grid.findLast((c) => c.isPast)?.dateString).toBe("2026-12-26");
      // The 27th is a Sunday, so the coming weekend opens on 2 January.
      expect(presetDates()).toEqual(["2026-12-28", "2026-12-29", "2027-01-02"]);
    });

    it("picks the weekend by the weekday in Bali", () => {
      // Friday the 25th in UTC, already Saturday the 26th in Bali.
      at("2026-12-25T17:00:00Z");
      expect(presetDates()).toEqual(["2026-12-27", "2026-12-28", "2027-01-02"]);
    });

    it("carries the turn of the year", () => {
      at("2026-12-31T16:00:00Z");
      expect(getTodayString()).toBe("2027-01-01");
      expect(getTomorrowString()).toBe("2027-01-02");
    });
  },
);

describe("addDays", () => {
  it("crosses months, years and leap days", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-01-01", -1)).toBe("2026-12-31");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
  });
});

describe("getQuickPresets", () => {
  it("counts from the day it is handed", () => {
    const dates = getQuickPresets("id", "2026-12-23").map((p) => p.dateString);
    expect(dates).toEqual(["2026-12-24", "2026-12-25", "2026-12-26"]);
  });
});
