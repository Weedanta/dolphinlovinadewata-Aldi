import { cn } from "@/lib/cn";

/**
 * The trailing disc inside a button. It is a button within a button: the arrow
 * never sits naked beside the label, it lives in its own circle flush with the
 * right inner padding, and it drifts up and to the right when the parent is
 * hovered so the control has some internal tension.
 */
export function IconDisc({
  children,
  tone = "onLight",
  className,
}: {
  children: React.ReactNode;
  tone?: "onLight" | "onDark" | "onAccent";
  className?: string;
}) {
  const tones = {
    onLight: "bg-foam-warm text-ink group-hover:bg-white",
    onDark: "bg-foam/15 text-foam",
    onAccent: "bg-foam/20 text-foam group-hover:bg-foam/30",
  };

  return (
    <span
      aria-hidden
      className={cn(
        "flex size-[2.375rem] shrink-0 items-center justify-center rounded-full",
        "transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        "group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
