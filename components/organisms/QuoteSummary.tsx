"use client";

import { Glyph } from "@/components/atoms/Glyph";
import { useCatalog } from "@/components/providers/CatalogProvider";
import type { Currency, Locale } from "@/content/types";
import { formatUnits } from "@/lib/currency";
import { formatShortDate } from "@/lib/date";
import type { QuoteView } from "@/lib/quoteView";
import type { Dictionary } from "@/lib/i18n";
import { lineLabel } from "@/lib/quoteLabels";

/**
 * The running receipt under the add-ons step.
 *
 * It is drawn on deep water because it is the one panel that is not a
 * question: everything above it is something you choose, and this is what
 * those choices come to. It carries no send button. Sending happens one step
 * later, on the review, once the reader has seen every answer in one place.
 */
export function QuoteSummary({
  view,
  dict,
  locale,
  currency,
  date,
  stay = false,
}: {
  view: QuoteView;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
  date?: string | null;
  /** A room was asked for: named here, priced in the chat. */
  stay?: boolean;
}) {
  const catalog = useCatalog();

  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-shell)] bg-abyss p-6 text-foam shadow-lift sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-[1.15rem] leading-tight">
          {dict.booking.summaryTitle}
        </p>
        {date ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-abyss-soft px-3 py-1 font-mono text-[11.5px] text-shallow">
            <Glyph name="Calendar" size={13} />
            <span>{formatShortDate(date, locale)}</span>
          </span>
        ) : null}
      </div>

      {view.lines.length === 0 ? (
        <p className="text-sm text-foam/65">{dict.booking.summaryEmpty}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {view.lines.map((line) => (
            <li
              key={line.id}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 text-sm sm:grid-cols-[1fr_auto_7rem]"
            >
              <span className="text-foam/80">
                {lineLabel(line.id, catalog, dict, locale)}
              </span>
              <span className="hidden font-mono text-xs text-foam/55 sm:block">
                {line.units} × {formatUnits(line.displayUnit, currency)}
              </span>
              <span className="text-right tabular-nums">
                {formatUnits(line.displayTotal, currency)}
              </span>
            </li>
          ))}
          {stay ? (
            <li className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 text-sm">
              <span className="text-foam/80">{dict.stay.addOnLine}</span>
              <span className="text-right text-shallow">{dict.stay.addOnPending}</span>
            </li>
          ) : null}
        </ul>
      )}

      <hr className="border-0 border-t border-line-dark" />

      <div className="flex items-end justify-between gap-4">
        <span className="text-[15px] font-semibold">{dict.booking.runningTotal}</span>
        <span className="font-display text-[1.9rem] leading-none tabular-nums">
          {formatUnits(view.displayTotal, currency)}
        </span>
      </div>

      {currency === "USD" ? (
        <p className="text-xs text-foam/60">{dict.booking.usdNote}</p>
      ) : null}

      <p className="rounded-[var(--radius-soft)] bg-abyss-soft px-4 py-3 text-[12.5px] leading-relaxed text-foam/75">
        {dict.booking.estimateNote}
      </p>
    </div>
  );
}
