import { cn } from "@/lib/cn";

/**
 * A single rule. With a `label` it becomes a rule broken by a short caption,
 * which is how the link hub separates its main actions from the rest.
 */
export function Divider({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  if (!label) {
    return (
      <hr
        className={cn("border-0 border-t border-current opacity-15", className)}
      />
    );
  }

  return (
    <p
      role="separator"
      aria-label={label}
      className={cn(
        "flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em]",
        className,
      )}
    >
      <span aria-hidden className="h-px flex-1 bg-current opacity-30" />
      <span aria-hidden className="opacity-75">
        {label}
      </span>
      <span aria-hidden className="h-px flex-1 bg-current opacity-30" />
    </p>
  );
}
