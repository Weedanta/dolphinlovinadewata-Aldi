import { cn } from "@/lib/cn";

type Gap = "none" | "xs" | "sm" | "md" | "lg" | "xl";

type StackProps = {
  children: React.ReactNode;
  gap?: Gap;
  align?: "start" | "center";
  as?:
    | "div"
    | "ul"
    | "ol"
    | "li"
    | "article"
    | "section"
    | "header"
    | "footer"
    | "nav"
    | "aside";
  className?: string;
};

const gaps: Record<Gap, string> = {
  none: "gap-0",
  xs: "gap-1.5",
  sm: "gap-3",
  md: "gap-5",
  lg: "gap-8",
  xl: "gap-14",
};

/** Vertical rhythm. Use this instead of a div with flex-col utilities. */
export function Stack({
  children,
  gap = "md",
  align = "start",
  as: Tag = "div",
  className,
}: StackProps) {
  return (
    <Tag
      className={cn(
        "flex flex-col",
        gaps[gap],
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
