import { formatClock } from "@/lib/currency";
import { cn } from "@/lib/cn";

/**
 * Clock times are monospace so they line up in a column. The whole product is
 * a schedule, so this is structural rather than stylistic.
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
  return (
    <time
      className={cn(
        "font-mono tracking-tight tabular-nums",
        sizes[size],
        className,
      )}
    >
      {formatClock(minutes)}
    </time>
  );
}
