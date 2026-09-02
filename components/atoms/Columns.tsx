import { cn } from "@/lib/cn";

type Ratio = "equal" | "wideLeft" | "wideRight";

const ratios: Record<Ratio, string> = {
  equal: "lg:grid-cols-2",
  wideLeft: "lg:grid-cols-[1fr_0.85fr]",
  wideRight: "lg:grid-cols-[0.95fr_1.05fr]",
};

/**
 * A two column split that collapses to one column below the large breakpoint.
 * Sections reach for this instead of writing their own grid, which is what
 * keeps raw layout markup out of the section layer.
 */
export function Columns({
  children,
  ratio = "equal",
  align = "start",
  gap = "lg",
  className,
}: {
  children: React.ReactNode;
  ratio?: Ratio;
  align?: "start" | "center";
  gap?: "md" | "lg";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1",
        ratios[ratio],
        gap === "lg" ? "gap-10 lg:gap-16" : "gap-8 lg:gap-10",
        align === "center" && "lg:items-center",
        className,
      )}
    >
      {children}
    </div>
  );
}
