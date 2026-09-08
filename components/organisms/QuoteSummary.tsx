"use client";

import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Glyph } from "@/components/atoms/Glyph";
import { addOnById } from "@/content/addons";
import { packageById } from "@/content/packages";
import { pickupById } from "@/content/pickups";
import type { Currency, Locale } from "@/content/types";
import { formatUnits } from "@/lib/currency";
import { formatShortDate } from "@/lib/date";
import type { QuoteView } from "@/lib/quoteView";
import type { Dictionary } from "@/lib/i18n";
import { pickupAreaName, whatsAppLink } from "@/lib/whatsapp";

/**
 * The receipt.
 *
 * It is the one panel on the page drawn on deep water, because it is the one
 * panel that is not a question: everything above it is something you choose,
 * and this is what those choices come to. Sitting it on the dark also puts the
 * only white button on the page at the end of the flow, which is where the
 * single action belongs.
 *
 * It appears on the last step and nowhere before it, so the send button cannot
 * be reached until every question that shapes the message has been answered.
 * The arithmetic is done by the builder above and handed down.
 */
export function QuoteSummary({
  view,
  message,
  dict,
  locale,
  currency,
  date,
  onSend,
}: {
  view: QuoteView;
  message: string;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
  date?: string | null;
  /**
   * Runs before the hand-off. The builder uses it to stop a quote leaving for
   * WhatsApp while a step is still unanswered, and to put the reader back on
   * the step that needs them.
   */
  onSend?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <div className="rounded-[var(--radius-shell)] bg-abyss p-1.5 shadow-lift">
      <div className="flex flex-col gap-5 rounded-[var(--radius-core)] bg-abyss-soft p-7 text-foam">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-[1.15rem] leading-tight">
            {dict.booking.summaryTitle}
          </p>
          {date ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-abyss px-2.5 py-1 text-[11px] font-mono text-shallow">
              <Glyph name="Calendar" size={13} />
              <span>{formatShortDate(date, locale)}</span>
            </span>
          ) : null}
        </div>

        {view.lines.length === 0 ? (
          <p className="text-sm text-foam/65">{dict.booking.summaryEmpty}</p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {view.lines.map((line) => (
              <li
                key={line.id}
                className="flex items-baseline justify-between gap-4 text-sm"
              >
                <span className="text-foam/75">
                  {lineLabel(line.id, dict, locale)}
                </span>
                <span className="flex shrink-0 items-baseline gap-2">
                  {line.units > 1 ? (
                    <span className="font-mono text-xs text-foam/45">
                      {line.units} x {formatUnits(line.displayUnit, currency)}
                    </span>
                  ) : null}
                  <span className="whitespace-nowrap tabular-nums">
                    {formatUnits(line.displayTotal, currency)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}

        <hr className="border-0 border-t border-line-dark" />

        <div className="flex items-end justify-between gap-4">
          <span className="text-sm text-foam/70">{dict.booking.total}</span>
          <span className="font-display text-[2.1rem] leading-none tabular-nums">
            {formatUnits(view.displayTotal, currency)}
          </span>
        </div>

        {currency === "USD" ? (
          <p className="text-xs text-foam/55">{dict.booking.usdNote}</p>
        ) : null}

        {view.hasEstimates ? (
          <p className="rounded-[var(--radius-soft)] bg-abyss p-3.5 text-xs leading-relaxed text-foam/70">
            {dict.booking.estimatedNote}
          </p>
        ) : null}

        <div className="flex flex-col gap-2">
          <ActionLink
            href={whatsAppLink(message)}
            size="lg"
            variant="onPhoto"
            external
            mark={<WhatsAppGlyph size={18} />}
            onClick={onSend}
            className="w-full"
          >
            {dict.booking.whatsappCta}
          </ActionLink>
          <p className="text-xs text-foam/55">{dict.booking.whatsappHint}</p>
        </div>
      </div>
    </div>
  );
}

/** Turns a quote line id back into something a person can read. */
function lineLabel(id: string, dict: Dictionary, locale: Locale): string {
  const [kind, value] = id.split(":");

  if (kind === "package") {
    const pkg = packageById(value);
    return pkg
      ? dict.packageNames[pkg.id as keyof typeof dict.packageNames]
      : value;
  }
  if (kind === "addon") {
    const addOn = addOnById(value);
    return addOn
      ? dict.addOns.names[addOn.id as keyof typeof dict.addOns.names]
      : value;
  }
  if (kind === "pickup") {
    const area = pickupById(value);
    return area
      ? `${dict.hero.surcharge}, ${pickupAreaName(area.id, locale)}`
      : dict.hero.surcharge;
  }
  return id;
}
