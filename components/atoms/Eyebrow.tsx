import { cn } from "@/lib/cn";

/**
 * A small label that names the section. Deliberately not a pill or a badge: it
 * sits on the baseline as plain text, so it introduces the heading under it
 * instead of floating above the page as its own object.
 */
export function Eyebrow({
  children,
  onDark = false,
  className,
}: {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[10.5px] uppercase tracking-[0.22em]",
        onDark ? "text-foam/55" : "text-ink-soft/80",
        className,
      )}
    >
      {children}
    </p>
  );
}
