"use client";

import { Glyph } from "@/components/atoms/Glyph";
import type { AddOn, Currency } from "@/content/types";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { addOnPriceLabel } from "@/lib/addonDisplay";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type AddOnRowProps = {
  addOn: AddOn;
  dict: Dictionary;
  currency: Currency;
  /** Omit both to render a read only card, as used on the packages page. */
  selected?: boolean;
  onToggle?: () => void;
};

/**
 * An extra, priced. Selecting one inverts the card to deep water in the same
 * way choosing a package does, so the two decisions on the booking page speak
 * one visual language instead of two.
 */
export function AddOnRow({
  addOn,
  dict,
  currency,
  selected,
  onToggle,
}: AddOnRowProps) {
  const { usdRate } = usePreferences();
  const name = dict.addOns.names[addOn.id as keyof typeof dict.addOns.names];
  const blurb = dict.addOns.blurbs[addOn.id as keyof typeof dict.addOns.blurbs];
  const price = addOnPriceLabel(addOn, dict, currency, usdRate);

  const body = (on: boolean) => (
    <span className="flex flex-1 flex-col gap-1.5 text-left">
      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="font-display text-[1.15rem] leading-snug">{name}</span>
        <span
          className={cn(
            "whitespace-nowrap text-sm",
            on ? "text-shallow" : "text-ink-soft",
          )}
        >
          {price}
        </span>
      </span>
      <span
        className={cn(
          "text-[14.5px] leading-relaxed",
          on ? "text-foam/75" : "text-ink-soft",
        )}
      >
        {blurb}
      </span>
      {addOn.estimated ? (
        <span
          className={cn("text-xs", on ? "text-foam/55" : "text-ink-soft/75")}
        >
          {dict.addOns.estimated}
        </span>
      ) : null}
    </span>
  );

  if (!onToggle) {
    return (
      <li className="rounded-[var(--radius-soft)] bg-white p-5 shadow-float">
        {body(false)}
      </li>
    );
  }

  const on = Boolean(selected);

  return (
    <li>
      <label
        className={cn(
          "flex cursor-pointer items-start gap-4 rounded-[var(--radius-soft)] p-5",
          "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          on
            ? "bg-abyss text-foam"
            : "bg-foam-warm text-ink hover:-translate-y-0.5 hover:bg-line",
        )}
      >
        <input
          type="checkbox"
          checked={on}
          onChange={onToggle}
          className="sr-only"
        />
        <span
          aria-hidden
          className={cn(
            "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg",
            on ? "bg-shallow text-abyss" : "bg-white text-transparent",
          )}
        >
          <Glyph name="Check" size={16} />
        </span>
        {body(on)}
      </label>
    </li>
  );
}
