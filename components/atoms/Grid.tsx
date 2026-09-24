import { cn } from "@/lib/cn";

type GridProps = {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4 | 5;
  gap?: "sm" | "md" | "lg";
  as?: "div" | "ul" | "ol";
  className?: string;
};

const columns = {
  // The base class already sets one column, so a single-column grid adds
  // nothing: it exists so a filtered list of one card can say so plainly.
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  // Compact cards only: five across needs the width of a wide container.
  5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
};

const gaps = { sm: "gap-4", md: "gap-6", lg: "gap-8" };

export function Grid({
  children,
  cols = 3,
  gap = "md",
  as: Tag = "div",
  className,
}: GridProps) {
  return (
    <Tag
      className={cn("grid grid-cols-1", columns[cols], gaps[gap], className)}
    >
      {children}
    </Tag>
  );
}
