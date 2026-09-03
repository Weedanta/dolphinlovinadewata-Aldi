"use client";

import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  icon?: GlyphName;
};

/**
 * Two or three mutually exclusive answers, shown as a row of pills in a tray.
 *
 * It is the same statement the selected package card makes, at the size of a
 * control: the chosen segment inverts to deep water, the others are simply the
 * tray showing through. There is no white pill and no ring, because a filled
 * shape against a solid ground is the only way this site says "this one".
 *
 * It is a radiogroup rather than a set of buttons so that a keyboard reaches it
 * once and then moves between the options with the arrow keys, which is what a
 * screen reader announces it as anyway.
 */
export function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Names the whole group for assistive tech, never drawn. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "inline-flex w-full max-w-md items-stretch gap-1 rounded-full bg-foam-warm p-1 sm:w-auto",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            // Only the chosen segment is a tab stop, so the group is entered
            // once and walked with the arrow keys, not tabbed through.
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              const step = event.key === "ArrowRight" ? 1 : -1;
              const index = options.findIndex((o) => o.value === value);
              const next = options[(index + step + options.length) % options.length];
              onChange(next.value);
            }}
            className={cn(
              `flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 text-center
              whitespace-normal sm:whitespace-nowrap
              rounded-full px-5 py-2.5 text-[14px] font-semibold
              transition-[background-color,color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tide`,
              selected
                ? "bg-abyss text-foam"
                : "bg-transparent text-ink-soft hover:bg-line hover:text-ink",
            )}
          >
            {option.icon ? <Glyph name={option.icon} size={16} /> : null}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
