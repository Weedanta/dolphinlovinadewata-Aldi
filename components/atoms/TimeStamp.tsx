import { clockParts } from "@/lib/currency";
import { cn } from "@/lib/cn";

/**
 * Clock times are monospace so they line up in a column. The whole product is
 * a schedule, so this is structural rather than stylistic.
 *
 * The meridiem is set smaller than the figure. Every time here is in the
 * morning, so the "AM" confirms rather than informs, and at full size it
 * would push a pickup card's figure onto a second line on a phone.
 */
export function TimeStamp({
  minutes,
  size = "md",
  className,
}: {
  minutes: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "text-xs", md: "text-sm", lg: "text-lg" };
  const { time, meridiem } = clockParts(minutes);
  return (
    <time
      className={cn(
        "font-mono tracking-tight tabular-nums",
        sizes[size],
        className,
      )}
    >
      {time}
      <span className="text-[0.68em]"> {meridiem}</span>
    </time>
  );
}
