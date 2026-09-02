import { cn } from "@/lib/cn";

/**
 * A block standing in for content that has not arrived.
 *
 * It is `aria-hidden` and carries no text, because a screen reader is told the
 * page is busy by the route transition itself. A row of announced empty boxes
 * would be noise on top of that.
 *
 * `tone` picks which of the two grounds the block is sitting on: the paper of
 * an ordinary section, or the deep water of a PageIntro and the footer.
 */
export function Skeleton({
  tone = "paper",
  radius = "soft",
  className,
}: {
  tone?: "paper" | "deep";
  radius?: "soft" | "core" | "shell" | "pill";
  className?: string;
}) {
  const radii = {
    soft: "rounded-[var(--radius-soft)]",
    core: "rounded-[var(--radius-core)]",
    shell: "rounded-[var(--radius-shell)]",
    pill: "rounded-full",
  };

  return (
    <span
      aria-hidden
      className={cn(
        "block",
        tone === "deep" ? "skeleton-deep" : "skeleton",
        radii[radius],
        className,
      )}
    />
  );
}
