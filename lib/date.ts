import type { Locale } from "@/content/types";

/**
 * Pure date utility functions for booking calendar date calculations,
 * formatting, and calendar grid generation without heavy external dependencies.
 *
 * All dates are handled as ISO "YYYY-MM-DD" strings to prevent timezone shifts.
 */

export function toISODateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseISODate(dateStr: string): {
  year: number;
  month: number; // 1-12
  day: number;
} {
  const [y, m, d] = dateStr.split("-").map(Number);
  return { year: y, month: m, day: d };
}

/*
  The boats leave from Lovina, so "today" is the day it is there, whoever is
  asking. The server runs on UTC and a visitor may be anywhere: read off their
  own clocks, the two disagree about the date for part of every day.
*/
const lovinaDay = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Makassar",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Today in Lovina. */
export function getTodayString(): string {
  const parts = Object.fromEntries(
    lovinaDay.formatToParts(new Date()).map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

/** Moves a calendar day. Worked in UTC, where no day is ever 23 or 25 hours. */
export function addDays(dateStr: string, days: number): string {
  const { year, month, day } = parseISODate(dateStr);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

/** Tomorrow in Lovina. */
export function getTomorrowString(): string {
  return addDays(getTodayString(), 1);
}

export function isPastDate(dateStr: string, referenceDateStr = getTodayString()): boolean {
  return dateStr < referenceDateStr;
}

export function isToday(dateStr: string, referenceDateStr = getTodayString()): boolean {
  return dateStr === referenceDateStr;
}

const ID_DAYS = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const ID_DAYS_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const EN_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const EN_DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const ID_MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function getMonthNames(locale: Locale): string[] {
  return locale === "id" ? ID_MONTHS : EN_MONTHS;
}

export function getWeekdayLabels(locale: Locale): string[] {
  // Monday to Sunday order
  if (locale === "id") {
    return ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  }
  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
}

export function formatDisplayDate(dateStr: string, locale: Locale): string {
  const { year, month, day } = parseISODate(dateStr);
  const date = new Date(year, month - 1, day);
  const dayOfWeekIndex = date.getDay();

  if (locale === "id") {
    const dayName = ID_DAYS[dayOfWeekIndex];
    const monthName = ID_MONTHS[month - 1];
    return `${dayName}, ${day} ${monthName} ${year}`;
  }

  const dayName = EN_DAYS[dayOfWeekIndex];
  const monthName = EN_MONTHS[month - 1];
  return `${dayName}, ${monthName} ${day}, ${year}`;
}

export function formatShortDate(dateStr: string, locale: Locale): string {
  const { year, month, day } = parseISODate(dateStr);
  const date = new Date(year, month - 1, day);
  const dayOfWeekIndex = date.getDay();

  if (locale === "id") {
    const dayShort = ID_DAYS_SHORT[dayOfWeekIndex];
    const monthShort = ID_MONTHS[month - 1].slice(0, 3);
    return `${dayShort}, ${day} ${monthShort} ${year}`;
  }

  const dayShort = EN_DAYS_SHORT[dayOfWeekIndex];
  const monthShort = EN_MONTHS[month - 1].slice(0, 3);
  return `${dayShort}, ${monthShort} ${day}, ${year}`;
}

export function formatMonthYear(year: number, monthIndex: number, locale: Locale): string {
  const monthName = (locale === "id" ? ID_MONTHS : EN_MONTHS)[monthIndex];
  return `${monthName} ${year}`;
}

export type CalendarDayCell = {
  dateString: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isPast: boolean;
  isToday: boolean;
};

/**
 * Generates a 7-column calendar matrix starting on Monday.
 * `monthIndex` is 0-indexed (0 = Jan, 11 = Dec).
 */
export function getCalendarGrid(
  year: number,
  monthIndex: number,
  todayStr = getTodayString(),
): CalendarDayCell[] {
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const daysInMonth = lastDay.getDate();

  // JavaScript getDay(): 0 = Sun, 1 = Mon, ..., 6 = Sat.
  // We want Monday as index 0, Sunday as index 6:
  const firstDayOfWeek = (firstDay.getDay() + 6) % 7;

  const cells: CalendarDayCell[] = [];

  // Previous month trailing days
  const prevMonthLastDay = new Date(year, monthIndex, 0).getDate();
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const dayNum = prevMonthLastDay - i;
    const prevDate = new Date(year, monthIndex - 1, dayNum);
    const dateString = toISODateString(prevDate);
    cells.push({
      dateString,
      dayNumber: dayNum,
      isCurrentMonth: false,
      isPast: isPastDate(dateString, todayStr),
      isToday: isToday(dateString, todayStr),
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const currDate = new Date(year, monthIndex, d);
    const dateString = toISODateString(currDate);
    cells.push({
      dateString,
      dayNumber: d,
      isCurrentMonth: true,
      isPast: isPastDate(dateString, todayStr),
      isToday: isToday(dateString, todayStr),
    });
  }

  // Next month leading days to complete grid rows
  const remaining = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= remaining; d++) {
    const nextDate = new Date(year, monthIndex + 1, d);
    const dateString = toISODateString(nextDate);
    cells.push({
      dateString,
      dayNumber: d,
      isCurrentMonth: false,
      isPast: isPastDate(dateString, todayStr),
      isToday: isToday(dateString, todayStr),
    });
  }

  return cells;
}

export type DatePreset = {
  id: "tomorrow" | "inTwoDays" | "weekend";
  label: string;
  dateString: string;
};

export function getQuickPresets(
  locale: Locale,
  todayStr = getTodayString(),
): DatePreset[] {
  const tomorrow = addDays(todayStr, 1);
  const inTwoDays = addDays(todayStr, 2);

  // The coming Saturday; on a Saturday, the one after.
  const { year, month, day } = parseISODate(todayStr);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay(); // 0 is Sun, 6 is Sat
  const weekend = addDays(todayStr, (6 - weekday + 7) % 7 || 7);

  if (locale === "id") {
    return [
      { id: "tomorrow", label: "Besok", dateString: tomorrow },
      { id: "inTwoDays", label: "Lusa", dateString: inTwoDays },
      { id: "weekend", label: "Akhir Pekan", dateString: weekend },
    ];
  }

  return [
    { id: "tomorrow", label: "Tomorrow", dateString: tomorrow },
    { id: "inTwoDays", label: "In 2 days", dateString: inTwoDays },
    { id: "weekend", label: "This weekend", dateString: weekend },
  ];
}
