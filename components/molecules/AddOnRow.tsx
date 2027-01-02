"use client";

import { CheckRow } from "@/components/molecules/CheckRow";
import { Glyph } from "@/components/atoms/Glyph";
import type { AddOn, Currency } from "@/content/types";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { addOnPriceLabel, addOnPriceParts } from "@/lib/addonDisplay";
import { pickText } from "@/lib/catalog/text";
import { formatMoney } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type AddOnRowProps = {
  addOn: AddOn;
  dict: Dictionary;
  currency: Currency;
  /** Omit both to render a read only card, as used on the packages page. */
  selected?: boolean;
  onToggle?: () => void;
  units?: number;
  onUnitsChange?: (units: number) => void;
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
  units,
  onUnitsChange,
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

  const currentUnits = units ?? 1;
  const isPerPerson = addOn.id === "breakfast" || addOn.pricing.kind === "perPerson";
  const isMultiUnit = on && isPerPerson && currentUnits > 1;
  const totalPriceIdr = isMultiUnit
    ? (addOn.pricing.kind === "perPerson" ? addOn.pricing.priceIdr * currentUnits : 0)
    : 0;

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
        {isMultiUnit ? formatMoney(totalPriceIdr, currency, usdRate) : parts.amount}
      </span>
      <span className={cn("text-[12px]", soft)}>
        {isMultiUnit ? `${currentUnits} × ${parts.amount}` : parts.unit}
      </span>
    </span>
  );

  return (
    <CheckRow
      on={on}
      onToggle={onToggle}
      title={name}
      blurb={blurb}
      photoUrl={addOn.photoUrl}
      icon={addOn.icon}
      price={priceBlock}
    >
          {addOn.estimated ? (
            <span className={cn("text-xs", on ? "text-foam/55" : "text-ink-soft")}>
              {dict.addOns.estimated}
            </span>
          ) : null}

          {on && onUnitsChange && isPerPerson ? (
            <div
              className="mt-2.5 flex flex-wrap items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <span className={cn("text-[12.5px] font-medium", on ? "text-foam/80" : "text-ink-soft")}>
                {dict.addOns.portions}:
              </span>
              <div className="inline-flex items-center rounded-lg border border-line-dark/60 bg-abyss-soft/90 p-0.5 shadow-inner">
                <button
                  type="button"
                  disabled={currentUnits <= 1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onUnitsChange(Math.max(1, currentUnits - 1));
                  }}
                  aria-label="Kurangi porsi"
                  className="flex size-7 items-center justify-center rounded-md text-foam transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                >
                  <Glyph name="Minus" size={13} />
                </button>
                <span className="min-w-8 px-1 text-center font-mono text-[13px] font-bold text-foam tabular-nums">
                  {currentUnits}
                </span>
                <button
                  type="button"
                  disabled={currentUnits >= 20}
                  onClick={(e) => {
                    e.stopPropagation();
                    onUnitsChange(Math.min(20, currentUnits + 1));
                  }}
                  aria-label="Tambah porsi"
                  className="flex size-7 items-center justify-center rounded-md text-foam transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                >
                  <Glyph name="Plus" size={13} />
                </button>
              </div>
              <span className={cn("text-[12.5px]", on ? "text-shallow font-medium" : "text-ink-soft")}>
                ({currentUnits} {dict.common.people})
              </span>
            </div>
          ) : null}
    </CheckRow>
  );
}
