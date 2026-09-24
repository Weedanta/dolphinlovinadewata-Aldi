import { Fragment } from "react";
import { Glyph } from "@/components/atoms/Glyph";
import { TimeCard } from "@/components/molecules/TimeCard";
import { cn } from "@/lib/cn";

export type TimeCardEntry = {
  id: string;
  atMinutes: number;
  label: string;
  emphasis?: boolean;
  approx?: boolean;
};

/**
 * A short sequence of times, read left to right.
 *
 * The cards share the width evenly rather than being placed at a percentage of
 * a clock, because the reader is being told an order, not a duration. Two times
 * forty minutes apart and two times three hours apart both mean "this, then
 * that", and the old axis rendered the first pair as almost the same point.
 *
 * The arrows are decoration on top of an ordered list, so they carry aria-hidden
 * and the order survives without them.
 */
export function TimeCardRow({
  entries,
  caption,
  className,
}: {
  entries: TimeCardEntry[];
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("w-full", className)}>
      <ol className="flex items-stretch gap-1.5">
        {entries.map((entry, index) => (
          <Fragment key={entry.id}>
            {index > 0 ? (
              <li aria-hidden className="flex shrink-0 items-center">
                <Glyph name="ArrowRight" size={14} className="opacity-30" />
              </li>
            ) : null}
            <TimeCard
              atMinutes={entry.atMinutes}
              label={entry.label}
              emphasis={entry.emphasis}
              approx={entry.approx}
            />
          </Fragment>
        ))}
      </ol>
      {caption ? <figcaption className="sr-only">{caption}</figcaption> : null}
    </figure>
  );
}
