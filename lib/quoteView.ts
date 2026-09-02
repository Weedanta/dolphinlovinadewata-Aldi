import type { Currency } from "@/content/types";
import { toDisplayUnits } from "./currency";
import type { Quote } from "./pricing";

export type QuoteViewLine = {
  id: string;
  units: number;
  /** Per-unit price already converted and rounded to whole display units. */
  displayUnit: number;
  /** Always displayUnit multiplied by units, so the row adds up on screen. */
  displayTotal: number;
  estimated: boolean;
};

export type QuoteView = {
  lines: QuoteViewLine[];
  displayTotal: number;
  hasEstimates: boolean;
};

/**
 * Rounding each rupiah figure to dollars independently produces rows that
 * visibly fail to add up: two people at Rp400.000 each reads as "2 x $25" with
 * a total of $49. This converts the per-unit price once and derives every other
 * number from it, so what the reader sees is internally consistent.
 *
 * In rupiah the conversion is the identity, so the exact charged amount is
 * never distorted.
 */
export function viewQuote(quote: Quote, currency: Currency, rate?: number): QuoteView {
  const lines = quote.lines.map((line) => {
    const displayUnit = toDisplayUnits(line.unitPriceIdr, currency, rate);
    return {
      id: line.id,
      units: line.units,
      displayUnit,
      displayTotal: displayUnit * line.units,
      estimated: line.estimated,
    };
  });

  return {
    lines,
    displayTotal: lines.reduce((sum, line) => sum + line.displayTotal, 0),
    hasEstimates: quote.hasEstimates,
  };
}
