import { TimeStamp } from "@/components/atoms/TimeStamp";
import { cn } from "@/lib/cn";

/**
 * One moment of the morning, as an object rather than a mark on an axis.
 *
 * The gradient ribbon this replaces drew every time against the same 04.30 to
 * 11.00 window, which meant the two figures a traveller actually needs — when
 * the driver knocks and when the boat leaves — came out as two ticks a few
 * pixels apart with 10px labels under them. Here the figure is the object, set
 * in the mono face the rest of the schedule uses, with the label beneath it.
 *
 * Emphasis fills the card with tide. Filling means "this is the one that moves":
 * a pickup time that changes with the area, against the fixed times around it.
 */
export function TimeCard({
  atMinutes,
  label,
  emphasis = false,
  approx = false,
}: {
  atMinutes: number;
  label: string;
  emphasis?: boolean;
  /** An estimate rather than a fixed time: printed with a leading "±". */
  approx?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex min-w-0 flex-1 basis-0 flex-col items-center gap-0.5 rounded-soft px-2 py-3 text-center",
        emphasis ? "bg-tide text-foam" : "bg-foam-warm text-ink",
      )}
    >
      {/*
        Three cards across a phone leave each figure about 56px, so "AM"
        drops under the digits there. Tight leading keeps it tucked under
        them rather than floating a full line below.
      */}
      <span className="font-mono text-lg font-bold leading-tight tracking-tight">
        {approx ? "±" : null}
        <TimeStamp minutes={atMinutes} size="lg" className="font-bold leading-tight" />
      </span>
      <span
        className={cn(
          "text-[11px] font-normal leading-[1.25] text-balance",
          emphasis ? "text-foam/80" : "text-ink-soft",
        )}
      >
        {label}
      </span>
    </li>
  );
}
