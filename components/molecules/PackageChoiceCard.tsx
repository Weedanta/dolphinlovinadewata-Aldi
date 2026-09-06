"use client";

import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import type { Currency, Locale, TourPackage } from "@/content/types";
import { formatDuration } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
import { isFlatRate, lowestRate } from "@/lib/pricing";
import { cn } from "@/lib/cn";

/**
 * A package, as something you press rather than a radio button with a label
 * beside it.
 *
 * The whole card is the control, and the chosen one inverts to deep water, so
 * there is never a question about which trip the summary is pricing. A faintly
 * tinted panel and a 4px radio dot, which is what this was, is invisible on a
 * phone in daylight, and a phone in daylight is exactly where this page is
 * read.
 */
export function PackageChoiceCard({
  pkg,
  dict,
  locale,
  currency,
  selected,
  onSelect,
}: {
  pkg: TourPackage;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
  selected: boolean;
  onSelect: () => void;
}) {
  const name = dict.packageNames[pkg.id as keyof typeof dict.packageNames];
  const blurb = dict.packageBlurbs[pkg.id as keyof typeof dict.packageBlurbs];
  const sharing = pkg.boat === "sharing";
  const boatLabel = sharing
    ? dict.packages.sharingTab
    : dict.packages.privateTab;

  // What the boat actually is only matters once you have picked it, so the
  // note rides the selected card. Printing it on all three turns the list
  // into three paragraphs to read before you can press anything.
  const note = sharing ? dict.packages.sharingNote : dict.packages.privateNote;

  // The open trip has one rate, so "from" would be promising a cheaper price
  // further down that does not exist.
  const flat = isFlatRate(pkg.tiers);

  return (
    <li>
      <label
        className={cn(
          "flex cursor-pointer flex-col gap-4 rounded-[var(--radius-soft)] p-5",
          "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          selected
            ? "bg-abyss text-foam"
            : "bg-foam-warm text-ink hover:-translate-y-0.5 hover:bg-line",
        )}
      >
        <input
          type="radio"
          name="package"
          value={pkg.id}
          checked={selected}
          onChange={onSelect}
          className="sr-only"
        />

        <span className="flex items-start justify-between gap-4">
          <span className="flex flex-col gap-1">
            <span
              className={cn(
                "font-mono text-[10.5px] uppercase tracking-[0.2em]",
                selected ? "text-shallow" : "text-ink-soft/80",
              )}
            >
              {boatLabel}
            </span>
            <span className="font-display text-[1.25rem] font-bold leading-snug">
              {name}
            </span>
          </span>

          {/*
            The tick is the only thing that changes size between states, so the
            row never reflows when a different package is chosen.
          */}
          <span
            aria-hidden
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-full",
              selected ? "bg-shallow text-abyss" : "bg-white text-transparent",
            )}
          >
            <Glyph name="Check" size={17} />
          </span>
        </span>

        <span
          className={cn(
            "text-[14.5px] font-normal leading-relaxed",
            selected ? "text-foam/75" : "text-ink-soft",
          )}
        >
          {blurb}
        </span>

        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Glyph
              name="Clock"
              size={14}
              className={selected ? "text-shallow" : "text-ink-soft"}
            />
            <span
              className={cn(
                "text-[13px] font-normal",
                selected ? "text-foam/75" : "text-ink-soft",
              )}
            >
              {formatDuration(pkg.durationMinutes, locale)}
            </span>
          </span>
          <span className="inline-flex items-baseline gap-1.5">
            {flat ? null : (
              <span
                className={cn(
                  "text-[13px] font-normal",
                  selected ? "text-foam/75" : "text-ink-soft",
                )}
              >
                {dict.packages.from}
              </span>
            )}
            <Price
              amountIdr={lowestRate(pkg.tiers)}
              currency={currency}
              size="sm"
              className="font-bold"
            />
            <span
              className={cn(
                "text-[13px]",
                selected ? "text-foam/75" : "text-ink-soft",
              )}
            >
              {dict.packages.perPerson}
            </span>
          </span>
        </span>

        {selected ? (
          <span className="text-[13px] leading-relaxed text-foam/70">
            {note}
          </span>
        ) : null}
      </label>
    </li>
  );
}
