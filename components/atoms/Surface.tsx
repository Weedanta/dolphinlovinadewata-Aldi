import { cn } from "@/lib/cn";

type SurfaceProps = {
  children: React.ReactNode;
  tone?: "paper" | "sunk" | "dark" | "outline" | "accent";
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "article" | "li" | "aside" | "section";
  /**
   * Wraps the panel in a second, wider enclosure so it reads as a plate sitting
   * in a tray rather than a rectangle dropped on the page. Reserved for the
   * panels that carry the page: the pickup card, the quote, a package.
   */
  bezel?: boolean;
  /** Lifts on hover. Only for panels that are themselves a link or a card. */
  interactive?: boolean;
  className?: string;
};

/*
  Every tone here is an opaque colour. The previous set leaned on white at a
  fraction of an alpha with a translucent hairline around it, which is the
  glassy look that reads as a template rather than as a designed page. A panel
  now separates from the ground by being a different solid colour, and by the
  shadow underneath it.
*/
const tones = {
  paper: "bg-white text-ink",
  sunk: "bg-foam-warm text-ink",
  dark: "bg-abyss-soft text-foam",
  outline: "border-2 border-line bg-transparent text-ink",
  accent: "bg-tide text-foam",
};

/* The tray. Solid, and always a step away from the core it holds. */
const shells = {
  paper: "bg-foam-warm",
  sunk: "bg-line",
  dark: "bg-abyss",
  outline: "bg-foam-warm",
  accent: "bg-tide-deep",
};

const paddings = { none: "", sm: "p-4", md: "p-5 sm:p-6", lg: "p-7 sm:p-9" };

/**
 * A panel. Without a bezel it is a single opaque surface. With one it becomes
 * two concentric shapes: an outer shell at the shell radius holding a core
 * 0.375rem inside it, which is exactly the difference between the two radius
 * tokens, so the curves stay parallel.
 */
export function Surface({
  children,
  tone = "paper",
  padding = "md",
  as: Tag = "div",
  bezel = false,
  interactive = false,
  className,
}: SurfaceProps) {
  const core = (
    <div
      className={cn(
        "h-full rounded-[var(--radius-core)]",
        tones[tone],
        paddings[padding],
      )}
    >
      {children}
    </div>
  );

  if (bezel) {
    return (
      <Tag
        className={cn(
          "rounded-[var(--radius-shell)] p-1.5 shadow-float",
          shells[tone],
          interactive &&
            "transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1.5 hover:shadow-raise",
          className,
        )}
      >
        {core}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn(
        "rounded-[var(--radius-soft)]",
        tones[tone],
        paddings[padding],
        interactive &&
          "transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1.5 hover:shadow-raise",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
