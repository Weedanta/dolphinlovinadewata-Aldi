"use client";

import { Glyph } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

export type TrackerStep = {
  id: string;
  title: string;
  /** What the traveller answered on that step, printed under its label. */
  answer?: string;
  /** What the step asks for, printed until it has an answer. */
  hint?: string;
  done: boolean;
};

/**
 * The rail across the top of the booking flow.
 *
 * The page now asks one question at a time, so something has to say how many
 * questions there are and which one you are on. Each disc is also the way back
 * to a step you have already opened: a traveller who wants to change the date
 * after picking a pickup area should not have to walk the whole flow again.
 *
 * A disc you have not reached yet is inert. Letting someone jump to the last
 * step would skip the answers the ones before it are there to collect.
 */
export function StepTracker({
  steps,
  current,
  reachable,
  onSelect,
}: {
  steps: TrackerStep[];
  current: number;
  /** Highest step the traveller has already opened. */
  reachable: number;
  onSelect: (index: number) => void;
}) {
  return (
    <ol className="flex items-start">
      {steps.map((step, index) => {
        const isCurrent = index === current;
        const open = index <= reachable;
        const isDone = step.done && open && !isCurrent;

        return (
          <li
            key={step.id}
            className="flex min-w-0 flex-1 flex-col items-center gap-2.5"
          >
            <div className="flex w-full items-center">
              <Rail lit={index <= reachable} blank={index === 0} />

              <button
                type="button"
                onClick={() => open && onSelect(index)}
                disabled={!open}
                aria-label={step.title}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full font-mono text-[15px] tabular-nums",
                  "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tide",
                  isCurrent
                    ? "bg-abyss text-foam"
                    : isDone
                      ? "bg-tide text-white"
                      : "bg-foam-warm text-ink-soft",
                  open
                    ? "cursor-pointer hover:scale-105 active:scale-95"
                    : "cursor-not-allowed",
                )}
              >
                {isDone ? (
                  <Glyph name="Check" size={18} />
                ) : (
                  index + 1
                )}
              </button>

              <Rail lit={index < reachable} blank={index === steps.length - 1} />
            </div>

            {/*
              The label stays on a phone as well, set smaller. The answer
              replaces the hint once there is one, so each column says either
              what the step wants or what you gave it, never both.
            */}
            <span className="flex min-w-0 flex-col items-center gap-0.5 px-0.5 text-center">
              <span
                className={cn(
                  "text-[11.5px] font-semibold leading-tight sm:text-[13px]",
                  isCurrent ? "text-ink" : "text-ink-soft",
                )}
              >
                {step.title}
              </span>
              {isDone && step.answer ? (
                <span className="line-clamp-3 text-[10.5px] leading-tight text-ink-soft sm:text-[12px]">
                  {step.answer}
                </span>
              ) : step.hint ? (
                <span className="line-clamp-2 text-[10.5px] leading-tight text-ink-soft sm:text-[12px]">
                  {step.hint}
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Half of the line between two discs. Drawn blank at the two open ends. */
function Rail({ lit, blank }: { lit: boolean; blank: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "h-0.5 flex-1 rounded-full transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        blank ? "bg-transparent" : lit ? "bg-tide" : "bg-line",
      )}
    />
  );
}
