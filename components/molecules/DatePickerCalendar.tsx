"use client";

import { useState } from "react";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Stack } from "@/components/atoms/Stack";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";
import {
  formatDisplayDate,
  formatMonthYear,
  getCalendarGrid,
  getQuickPresets,
  getWeekdayLabels,
  isPastDate,
  parseISODate,
} from "@/lib/date";
import type { Dictionary } from "@/lib/i18n";
import { useToday } from "@/lib/useToday";

export function DatePickerCalendar({
  dict,
  locale,
  serverToday,
  value,
  onChange,
}: {
  dict: Dictionary;
  locale: Locale;
  /** Today in Lovina when the server rendered the page. */
  serverToday: string;
  /** ISO date string "YYYY-MM-DD" or null. */
  value: string | null;
  onChange: (dateString: string) => void;
}) {
  const todayStr = useToday(serverToday);
  const initialDate = value ? parseISODate(value) : parseISODate(todayStr);

  const [pickedYear, setViewYear] = useState(initialDate.year);
  const [pickedMonth, setViewMonth] = useState(initialDate.month - 1); // 0-indexed

  // A month that has ended since it was opened gives way to the current one.
  const todayParsed = parseISODate(todayStr);
  const isCurrentMonthView =
    pickedYear * 12 + pickedMonth <= todayParsed.year * 12 + todayParsed.month - 1;
  const viewYear = isCurrentMonthView ? todayParsed.year : pickedYear;
  const viewMonth = isCurrentMonthView ? todayParsed.month - 1 : pickedMonth;

  const handlePrevMonth = () => {
    if (isCurrentMonthView) return;
    if (viewMonth === 0) {
      setViewYear(viewYear - 1);
      setViewMonth(11);
    } else {
      setViewYear(viewYear);
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear(viewYear + 1);
      setViewMonth(0);
    } else {
      setViewYear(viewYear);
      setViewMonth(viewMonth + 1);
    }
  };

  const presets = getQuickPresets(locale, todayStr);
  const weekdays = getWeekdayLabels(locale);
  const cells = getCalendarGrid(viewYear, viewMonth, todayStr);

  const handleSelect = (dateStr: string) => {
    onChange(dateStr);
    const { year, month } = parseISODate(dateStr);
    setViewYear(year);
    setViewMonth(month - 1);
  };

  return (
    <Stack gap="md" className="w-full select-none">
      {/*
        The three chips carry their own names -- tomorrow, the day after, the
        weekend -- so the kicker that used to sit over them was labelling
        something already labelled.
      */}
      <Stack gap="xs">
        <Cluster gap="xs">
          {presets.map((preset) => {
            const isSelected = value === preset.dateString;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelect(preset.dateString)}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all duration-300",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tide",
                  isSelected
                    ? "bg-abyss text-foam shadow-float scale-[1.02]"
                    : "bg-foam-warm text-ink-soft hover:bg-tide hover:text-white active:scale-95",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </Cluster>
      </Stack>

      {/* Calendar container */}
      <div className="rounded-[var(--radius-soft)] border border-line bg-foam/40 p-4 sm:p-5">
        {/* Month & navigation header */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-display text-[1.15rem] leading-tight text-ink">
            {formatMonthYear(viewYear, viewMonth, locale)}
          </h3>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={isCurrentMonthView}
              aria-label={dict.booking.prevMonth}
              className={cn(
                "flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-colors duration-200",
                "shadow-sm hover:bg-tide hover:text-white active:scale-95",
                "disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-ink disabled:active:scale-100",
              )}
            >
              <Glyph name="ChevronLeft" size={17} />
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label={dict.booking.nextMonth}
              className={cn(
                "flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink transition-colors duration-200",
                "shadow-sm hover:bg-tide hover:text-white active:scale-95",
              )}
            >
              <Glyph name="ChevronRight" size={17} />
            </button>
          </div>
        </div>

        {/* Weekday labels */}
        <div className="grid grid-cols-7 gap-1 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft/70">
          {weekdays.map((day) => (
            <div key={day} className="py-1">
              {day}
            </div>
          ))}
        </div>

        {/* Day cells grid */}
        <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-1.5">
          {cells.map((cell) => {
            const isSelected = value === cell.dateString;
            const disabled = cell.isPast || (!cell.isCurrentMonth && isPastDate(cell.dateString, todayStr));

            return (
              <button
                key={cell.dateString}
                type="button"
                disabled={disabled}
                onClick={() => handleSelect(cell.dateString)}
                aria-pressed={isSelected}
                aria-label={formatDisplayDate(cell.dateString, locale)}
                className={cn(
                  "relative flex aspect-square cursor-pointer items-center justify-center rounded-full font-mono text-sm tabular-nums",
                  "transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tide",
                  // Disabled state
                  disabled && "cursor-not-allowed opacity-20 hover:bg-transparent pointer-events-none",
                  // Non-current month styling
                  !cell.isCurrentMonth && !disabled && "opacity-45",
                  // Selected state
                  isSelected && "bg-tide font-bold text-white shadow-lift scale-105 z-10",
                  // Today state (unselected)
                  cell.isToday && !isSelected && "ring-1 ring-tide font-bold text-tide bg-white",
                  // Normal available state (unselected)
                  !isSelected && !cell.isToday && !disabled && "bg-white/70 text-ink hover:bg-tide hover:text-white hover:scale-105 active:scale-95",
                )}
              >
                {cell.dayNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected date feedback banner */}
      {value ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-soft)] bg-foam-warm px-4 py-3 text-sm text-ink-soft">
          <Cluster gap="xs" align="center">
            <span className="text-tide">
              <Glyph name="Calendar" size={17} />
            </span>
            <span className="font-semibold text-ink">
              {formatDisplayDate(value, locale)}
            </span>
          </Cluster>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 font-mono text-[11.5px] font-medium text-ink shadow-sm">
            <span>🌅</span>
            <span>{dict.booking.dateDepartureNote}</span>
          </span>
        </div>
      ) : null}
    </Stack>
  );
}
