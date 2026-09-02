import { cn } from "@/lib/cn";

type Gap = "xs" | "sm" | "md" | "lg";
type Align = "start" | "center" | "baseline" | "end";
type Justify = "start" | "center" | "between" | "end";

type ClusterProps = {
  children: React.ReactNode;
  gap?: Gap;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  as?: "div" | "ul" | "li" | "nav" | "header";
  className?: string;
};

const gaps: Record<Gap, string> = {
  xs: "gap-1.5",
  sm: "gap-3",
  md: "gap-5",
  lg: "gap-8",
};
const aligns: Record<Align, string> = {
  start: "items-start",
  center: "items-center",
  baseline: "items-baseline",
  end: "items-end",
};
const justifies: Record<Justify, string> = {
  start: "justify-start",
  center: "justify-center",
  between: "justify-between",
  end: "justify-end",
};

/** Horizontal grouping. Use this instead of a div with flex-row utilities. */
export function Cluster({
  children,
  gap = "sm",
  align = "center",
  justify = "start",
  wrap = true,
  as: Tag = "div",
  className,
}: ClusterProps) {
  return (
    <Tag
      className={cn(
        "flex",
        wrap && "flex-wrap",
        gaps[gap],
        aligns[align],
        justifies[justify],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
