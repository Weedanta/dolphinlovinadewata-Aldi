"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import { formatMoney } from "@/lib/currency";
import type { Currency } from "@/content/types";
import { cn } from "@/lib/cn";

type PriceProps = {
  amountIdr: number;
  currency: Currency;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "text-[1.05rem]",
  md: "text-[1.45rem]",
  lg: "text-[clamp(2rem,4vw,3rem)]",
};

/**
 * Every price on the site comes through here, which is what lets a single
 * live rate reach all of them: the component reads it from context rather
 * than each caller having to thread it down.
 */
export function Price({
  amountIdr,
  currency,
  size = "md",
  className,
}: PriceProps) {
  const { usdRate } = usePreferences();

  return (
    <span className={cn("font-display tabular-nums", sizes[size], className)}>
      {formatMoney(amountIdr, currency, usdRate)}
    </span>
  );
}
