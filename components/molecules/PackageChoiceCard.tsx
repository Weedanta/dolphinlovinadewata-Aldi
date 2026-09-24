"use client";

import Image from "next/image";
import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import type { Currency, Locale, TourPackage } from "@/content/types";
import { pickText } from "@/lib/catalog/text";
import { formatDuration } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
import { isFlatRate, lowestRate } from "@/lib/pricing";
import { cn } from "@/lib/cn";

/**
 * A package, as one row you press.
 *
 * Photo, then the name and what the trip is, then the facts that decide it:
 * how long and how much. The price sits in a column of its own so that down a
 * list of five the figures line up and can be read without reading the copy.
 *
 * The whole row is the control, and the chosen one inverts to deep water, so
 * there is never a question about which trip the total is pricing.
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
  const name = pickText(pkg.name, locale);
  const blurb = pickText(pkg.blurb, locale);

  // The open trip has one rate, so "from" would be promising a cheaper price
  // further down that does not exist.
  const flat = isFlatRate(pkg.tiers);
  const soft = selected ? "text-foam/75" : "text-ink-soft";

  return (
    <li>
      <label
        className={cn(
          "grid cursor-pointer grid-cols-[6.5rem_1fr] gap-x-4 gap-y-3 rounded-[var(--radius-soft)] p-3",
          "sm:grid-cols-[9rem_1fr_10rem] sm:p-3.5",
          "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          selected
            ? "bg-abyss text-foam shadow-lift"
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

        <span className="relative aspect-4/3 self-start overflow-hidden rounded-xl bg-abyss-soft">
          {pkg.photoUrl ? (
            <Image
              src={pkg.photoUrl}
              alt=""
              fill
              sizes="(min-width: 640px) 144px, 104px"
              draggable={false}
              className="object-cover"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-shallow">
              <Glyph name="Sailboat" size={28} />
            </span>
          )}
        </span>

        <span className="flex min-w-0 flex-col gap-1.5 py-0.5">
          <span className="font-display text-[1.05rem] font-bold leading-snug sm:text-[1.1rem]">
            {name}
          </span>
          <span className={cn("line-clamp-3 text-[13.5px] leading-relaxed", soft)}>
            {blurb}
          </span>
        </span>

        {/*
          Beside the copy from the small breakpoint up, and under it on a
          phone, where three columns would leave the blurb one word wide.
        */}
        <span
          className={cn(
            "col-span-2 flex items-center justify-between gap-3 border-t pt-3",
            "sm:col-span-1 sm:flex-col sm:items-stretch sm:justify-start sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0.5",
            selected ? "border-line-dark" : "border-line",
          )}
        >
          <span className="flex items-center justify-between gap-3">
            <span className={cn("inline-flex items-center gap-1.5 text-[13px]", soft)}>
              <Glyph name="Clock" size={14} className={selected ? "text-shallow" : undefined} />
              {formatDuration(pkg.durationMinutes, locale, pkg.durationMaxMinutes)}
            </span>
            <Radio on={selected} className="hidden sm:flex" />
          </span>

          <span className="flex items-center gap-3 sm:mt-auto">
            <span className="flex flex-col">
              {flat ? null : (
                <span className={cn("text-[12px] leading-tight", soft)}>
                  {dict.packages.from}
                </span>
              )}
              <span className="inline-flex items-baseline gap-1">
                <Price
                  amountIdr={lowestRate(pkg.tiers)}
                  currency={currency}
                  size="sm"
                  className="text-[1.05rem] font-bold"
                />
                <span className={cn("text-[12px]", soft)}>
                  {dict.packages.perPerson}
                </span>
              </span>
            </span>
            <Radio on={selected} className="sm:hidden" />
          </span>
        </span>
      </label>
    </li>
  );
}

/** The drawn radio. The real one is the visually hidden input above. */
function Radio({ on, className }: { on: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-6 shrink-0 items-center justify-center rounded-full border-2",
        on ? "border-foam bg-foam" : "border-line bg-white",
        className,
      )}
    >
      <span
        className={cn(
          "size-3 rounded-full transition-transform duration-300",
          on ? "scale-100 bg-tide" : "scale-0 bg-transparent",
        )}
      />
    </span>
  );
}
