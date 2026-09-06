import { Glyph } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

/**
 * One line of what a package covers (or does not cover).
 */
export function IncludeItem({
  children,
  variant = "include",
}: {
  children: React.ReactNode;
  variant?: "include" | "exclude";
}) {
  const isExclude = variant === "exclude";
  return (
    <li className="flex items-start gap-2.5 text-sm font-normal">
      <Glyph
        name={isExclude ? "X" : "Check"}
        size={16}
        className={cn("mt-1", isExclude ? "text-ink-soft opacity-60" : "text-tide")}
      />
      <span className={cn(isExclude ? "text-ink-soft opacity-80" : "opacity-85")}>
        {children}
      </span>
    </li>
  );
}
