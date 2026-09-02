import { cn } from "@/lib/cn";

export type ActionVariant = "primary" | "outline" | "quiet" | "onDark" | "onPhoto";
export type ActionSize = "sm" | "md" | "lg";

/*
  Every action on the site is a pill. The group class is what lets the nested
  icon disc react to the parent's hover, and the scale on press is what gives
  the control a sense of mass instead of a flat colour swap.
*/
const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold " +
  "cursor-pointer will-change-transform transition-[background-color,border-color,color,box-shadow,transform] " +
  "duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.975] " +
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

/*
  No translucent edges anywhere. A secondary action is a solid two pixel rule
  in the ink colour that fills on hover, which reads as a deliberate button
  rather than a pane of frosted glass.
*/
const variants: Record<ActionVariant, string> = {
  primary:
    "bg-tide text-white shadow-[0_12px_28px_-12px_rgba(11,107,212,0.8)] " +
    "hover:bg-abyss hover:shadow-[0_18px_38px_-14px_rgba(4,24,46,0.85)]",
  outline: "border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-foam",
  quiet: "text-ink-soft hover:bg-foam-warm hover:text-ink",
  onDark: "border-2 border-foam bg-transparent text-foam hover:bg-foam hover:text-abyss",
  onPhoto: "bg-white text-abyss shadow-[0_14px_32px_-14px_rgba(4,24,46,0.9)] hover:bg-shallow-soft",
};

/** Every size clears the 44px minimum touch target. */
const sizes: Record<ActionSize, string> = {
  sm: "min-h-11 px-4 text-[13px] tracking-[-0.01em]",
  md: "min-h-12 px-6 text-[14.5px] tracking-[-0.01em]",
  lg: "min-h-[3.5rem] pl-7 pr-2.5 text-[15px] tracking-[-0.01em]",
};

/**
 * Large actions carry a trailing icon inside its own disc, so the size runs
 * flush to the right padding rather than leaving a naked arrow beside the
 * label. Sizes without that treatment keep symmetric padding.
 */
const sizesWithoutDisc: Record<ActionSize, string> = {
  ...sizes,
  lg: "min-h-[3.5rem] px-8 text-[15px] tracking-[-0.01em]",
};

export function actionClass(
  variant: ActionVariant = "primary",
  size: ActionSize = "md",
  extra?: string,
  hasDisc = false,
) {
  const scale = hasDisc ? sizes : sizesWithoutDisc;
  return cn(base, variants[variant], scale[size], extra);
}
