import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { seedCatalog } from "./catalog/seed";
import { quote as priceQuote, type Selection } from "./pricing";
import { viewQuote } from "./quoteView";

/** Every quote in this file is priced against the seeded catalog. */
const quote = (selection: Selection) => priceQuote(selection, seedCatalog);

describe("viewQuote", () => {
  it("leaves rupiah exactly as charged", () => {
    const q = quote({
      packageId: "private-all",
      pax: 2,
      freeChildren: 0,
      addOnIds: [],
      pickupId: null,
      pickupMode: "pickup",
    });
    const view = viewQuote(q, "IDR");
    expect(view.displayTotal).toBe(700_000);
    expect(view.displayTotal).toBe(q.totalIdr);
  });

  it("keeps dollar rows adding up, which raw rounding does not", () => {
    // Three people at Rp200.000 each. Rounding the unit and the total separately
    // gives "3 x $11" beside a total of $34, which reads as an error.
    const q = quote({
      packageId: "private-sunrise",
      pax: 3,
      freeChildren: 0,
      addOnIds: [],
      pickupId: null,
      pickupMode: "pickup",
    });
    const view = viewQuote(q, "USD");
    const line = view.lines[0];

    expect(line.displayTotal).toBe(line.displayUnit * line.units);
    expect(view.displayTotal).toBe(line.displayTotal);
    expect(Math.round(q.totalIdr / site.usdRate)).not.toBe(view.displayTotal);
  });

  it("sums every line into the displayed total", () => {
    const q = quote({
      packageId: "private-all",
      pax: 3,
      freeChildren: 1,
      addOnIds: ["snorkeling", "underwater-camera"],
      pickupId: "ubud",
      pickupMode: "pickup",
    });
    for (const currency of ["IDR", "USD"] as const) {
      const view = viewQuote(q, currency);
      const summed = view.lines.reduce((total, line) => total + line.displayTotal, 0);
      expect(view.displayTotal).toBe(summed);
    }
  });

  it("carries the estimate flag through", () => {
    const q = quote({
      packageId: "sharing-sunrise",
      pax: 2,
      freeChildren: 0,
      addOnIds: ["breakfast"],
      pickupId: null,
      pickupMode: "pickup",
    });
    expect(viewQuote(q, "IDR").hasEstimates).toBe(true);
  });
});
