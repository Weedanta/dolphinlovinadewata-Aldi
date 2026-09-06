"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  icon?: GlyphName;
};

/**
 * Two or three mutually exclusive answers, shown as an animated toggle tray.
 *
 * An animated active pill glides smoothly behind the active choice using
 * motion's layoutId spring physics.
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
  const toggleId = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "inline-flex w-full max-w-md items-center gap-1 rounded-full p-1 sm:w-auto select-none",
        "bg-ink/[0.055] ring-1 ring-ink/[0.06]",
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
              "relative flex min-w-0 flex-1 cursor-pointer items-center justify-center text-center",
              "whitespace-normal sm:whitespace-nowrap",
              "rounded-full px-5 py-2.5 text-[14px] font-semibold",
              "transition-colors duration-300",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tide",
              selected ? "text-foam" : "text-ink-soft hover:text-ink",
            )}
          >
            {selected ? (
              <motion.span
                layoutId={`segmented-active-${toggleId}`}
                className="absolute inset-0 rounded-full bg-abyss"
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 34,
                }}
              />
            ) : null}

            <span className="relative z-10 flex items-center justify-center gap-2">
              {option.icon ? (
                <span className="inline-flex shrink-0 items-center justify-center">
                  <Glyph name={option.icon} size={16} />
                </span>
              ) : null}
              <span>{option.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
