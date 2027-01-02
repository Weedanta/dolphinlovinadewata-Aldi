"use client";

import { useId } from "react";
import type { Locale } from "@/content/types";
import { cn } from "@/lib/cn";
import { formatShortDate, shiftDate } from "@/lib/date";
import type { Dictionary } from "@/lib/i18n";
import type { StayCheckIn } from "@/lib/pricing";

const CHOICES: { id: StayCheckIn; offset: number }[] = [
  { id: "before", offset: -1 },
  { id: "tripDay", offset: 0 },
];

/**
 * The night before, or the day itself. The trip date is already known, so the
 * guest picks a side of it and reads the date it works out to, instead of
 * filling in a second calendar.
 */
export function StayCheckInChoice({
  dict,
  locale,
  value,
  onChange,
  tripDate,
  note,
}: {
  dict: Dictionary;
  locale: Locale;
  value: StayCheckIn;
  onChange: (value: StayCheckIn) => void;
  tripDate: string | null;
  note?: string;
}) {
  const name = useId();

  return (
    <fieldset className="mx-3 border-t border-line-dark pb-4 pt-3.5 sm:mx-3.5">
      <legend className="float-left mb-2.5 w-full text-[13.5px] font-semibold">
        {dict.stay.checkInQuestion}
      </legend>
      <div className="clear-both grid grid-cols-2 gap-2.5">
        {CHOICES.map(({ id, offset }) => {
          const chosen = id === value;
          const copy = dict.stay.checkIn[id];
          return (
            <label
              key={id}
              className={cn(
                "flex cursor-pointer flex-col gap-0.5 rounded-xl px-3.5 py-3 transition-colors duration-300",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-shallow",
                chosen ? "bg-tide text-white" : "bg-abyss-soft text-foam hover:bg-line-dark",
              )}
            >
              <input
                type="radio"
                name={name}
                checked={chosen}
                onChange={() => onChange(id)}
                className="sr-only"
              />
              <span className="text-[15px] font-bold leading-tight">{copy.label}</span>
              <span className="text-[12.5px] leading-snug">{copy.hint}</span>
              {tripDate ? (
                <span className="text-[12.5px] leading-snug">
                  {formatShortDate(shiftDate(tripDate, offset), locale)}
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
      {note ? <p className="mt-3 text-[12.5px] leading-relaxed text-foam/75">{note}</p> : null}
    </fieldset>
  );
}
