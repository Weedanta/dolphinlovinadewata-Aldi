"use client";

import Image from "next/image";
import { Glyph } from "@/components/atoms/Glyph";
import type { AddOn, Currency } from "@/content/types";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { addOnPriceLabel, addOnPriceParts } from "@/lib/addonDisplay";
import { pickText } from "@/lib/catalog/text";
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
  const { locale, usdRate } = usePreferences();
  const name = pickText(addOn.name, locale);
  const blurb = pickText(addOn.blurb, locale);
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
  const parts = addOnPriceParts(addOn, dict, currency, usdRate);
  const soft = on ? "text-foam/75" : "text-ink-soft";

  /*
    On the booking page the figure is the thing being decided, so it gets a
    column of its own, large, with its unit under it. On a phone the column
    folds under the copy rather than squeezing it.
  */
  const priceBlock = (
    <span className="flex flex-col sm:items-end">
      {parts.from ? (
        <span className={cn("text-[12px] leading-tight", soft)}>{dict.packages.from}</span>
      ) : null}
      <span className="font-display text-[1.05rem] font-bold leading-tight tabular-nums">
        {parts.amount}
      </span>
      <span className={cn("text-[12px]", soft)}>{parts.unit}</span>
    </span>
  );

  return (
    <li>
      <label
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-[var(--radius-soft)] p-3 sm:gap-4 sm:p-3.5",
          "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          on
            ? "bg-abyss text-foam shadow-lift"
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
            "flex size-6 shrink-0 items-center justify-center rounded-md border-2",
            on ? "border-shallow bg-shallow text-abyss" : "border-line bg-white text-transparent",
          )}
        >
          <Glyph name="Check" size={15} />
        </span>

        {/* The photo from the admin panel, or the add-on icon when there is none. */}
        <span className="relative aspect-4/3 w-20 shrink-0 overflow-hidden rounded-xl bg-white sm:w-28">
          {addOn.photoUrl ? (
            <Image src={addOn.photoUrl} alt="" fill sizes="112px" className="object-cover" />
          ) : (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center text-tide">
              <Glyph name={addOn.icon} size={26} />
            </span>
          )}
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-display text-[1.02rem] font-bold leading-snug">{name}</span>
          <span className={cn("text-[13.5px] leading-relaxed", soft)}>{blurb}</span>
          {addOn.estimated ? (
            <span className={cn("text-xs", on ? "text-foam/55" : "text-ink-soft")}>
              {dict.addOns.estimated}
            </span>
          ) : null}
          <span className="mt-1 sm:hidden">{priceBlock}</span>
        </span>

        <span
          className={cn(
            "hidden w-32 shrink-0 self-stretch items-center justify-end border-l pl-4 sm:flex",
            on ? "border-line-dark" : "border-line",
          )}
        >
          {priceBlock}
        </span>
      </label>
    </li>
  );
}
