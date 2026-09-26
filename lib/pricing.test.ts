import { describe, expect, it } from "vitest";
import { seedCatalog } from "./catalog/seed";
import { addOnsForPackage, packageById as byId } from "./catalog/select";
import { chargeablePax, hasPickupAnswer, isFlatRate, lowestRate, quote as priceQuote, resolveTier } from "./pricing";
import type { Catalog, PriceTier } from "@/content/types";
import type { Selection } from "./pricing";

const pkg = (id: string) => byId(seedCatalog, id)!;
/** Every quote in this file is priced against the seeded catalog. */
const quote = (selection: Selection) => priceQuote(selection, seedCatalog);

const sharing = pkg("sharing-sunrise");
const privateAll = pkg("private-all");

/**
 * The live sheet no longer sells snorkelling as an extra, but the rule that
 * hides an extra the package already does still has to hold, so it is tested
 * against a catalog with one reef add-on put back.
 */
const withReef: Catalog = {
  ...seedCatalog,
  addOns: [
    {
      id: "snorkeling",
      name: { id: "Snorkeling", en: "Snorkelling" },
      blurb: { id: "Satu jam di karang.", en: "One hour on the reef." },
      photoUrl: null,
      icon: "Fish",
      pricing: {
        kind: "tiered",
        tiers: [
          { minPax: 1, maxPax: 2, pricePerPersonIdr: 150_000 },
          { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
        ],
      },
      estimated: false,
      boats: ["private"],
      coversActivity: "snorkeling",
      sortOrder: 10,
      isActive: true,
    },
    ...seedCatalog.addOns,
  ],
};

describe("resolveTier", () => {
  it("returns null below the first band", () => {
    expect(resolveTier(0, sharing.tiers)).toBeNull();
    expect(resolveTier(-3, sharing.tiers)).toBeNull();
  });

  // The open trip is one guaranteed rate. A solo traveller pays what a party
  // of ten pays, because the boat is filled by other guests either way, and
  // the whole point of the change was that booking alone stops being punished.
  it.each([[1, 75_000], [2, 75_000], [5, 75_000], [6, 75_000], [40, 75_000]])(
    "sharing boat, %i pax costs %i each",
    (pax, expected) => {
      expect(resolveTier(pax, sharing.tiers)?.pricePerPersonIdr).toBe(expected);
    },
  );

  it.each([
    [1, 550_000],
    [2, 350_000],
    [3, 300_000],
    [4, 275_000],
    [5, 250_000],
    [10, 250_000],
  ])("private full experience, %i pax costs %i each", (pax, expected) => {
    expect(resolveTier(pax, privateAll.tiers)?.pricePerPersonIdr).toBe(expected);
  });

  it("treats a null ceiling as open ended", () => {
    const tiers: PriceTier[] = [{ minPax: 2, maxPax: null, pricePerPersonIdr: 10 }];
    expect(resolveTier(999, tiers)?.pricePerPersonIdr).toBe(10);
    expect(resolveTier(1, tiers)).toBeNull();
  });
});

describe("hasPickupAnswer", () => {
  const base = { packageId: "sharing-sunrise", pax: 2, freeChildren: 0, addOnIds: [] };

  it("is unanswered while the guest expects a pickup with no area", () => {
    expect(hasPickupAnswer({ ...base, pickupId: null, pickupMode: "pickup" })).toBe(false);
  });

  it("is answered by an area", () => {
    expect(hasPickupAnswer({ ...base, pickupId: "lovina", pickupMode: "pickup" })).toBe(true);
  });

  // The whole point of the mode: coming alone is an answer, not a blank field.
  it("is answered by coming on your own, with no area at all", () => {
    expect(hasPickupAnswer({ ...base, pickupId: null, pickupMode: "self" })).toBe(true);
  });
});

describe("chargeablePax", () => {
  it("excludes children aged five and under", () => {
    expect(
      chargeablePax({ packageId: "sharing-sunrise", pax: 5, freeChildren: 2, addOnIds: [], pickupId: null, pickupMode: "pickup" }),
    ).toBe(3);
  });

  it("never goes negative when the free count exceeds the party", () => {
    expect(
      chargeablePax({ packageId: "sharing-sunrise", pax: 2, freeChildren: 5, addOnIds: [], pickupId: null, pickupMode: "pickup" }),
    ).toBe(0);
  });
});

describe("quote", () => {
  it("prices a plain sharing trip for four", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 4, freeChildren: 0, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    expect(q.chargeablePax).toBe(4);
    expect(q.totalIdr).toBe(300_000);
    expect(q.hasEstimates).toBe(false);
  });

  it("charges a lone open trip guest the same rate as a full boat", () => {
    const alone = quote({ packageId: "sharing-sunrise", pax: 1, freeChildren: 0, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    const crowd = quote({ packageId: "sharing-sunrise", pax: 10, freeChildren: 0, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    expect(alone.totalIdr).toBe(75_000);
    expect(crowd.totalIdr).toBe(750_000);
  });

  it("drops free children out of the tier lookup, not just the headcount", () => {
    // Six people, two toddlers, on a private boat where bands still move.
    // Four pay, so the 4 person band applies at 275k, not the 5-plus at 250k.
    const q = quote({ packageId: "private-all", pax: 6, freeChildren: 2, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    expect(q.chargeablePax).toBe(4);
    expect(q.totalIdr).toBe(1_100_000);
  });

  it("adds a per-person add-on at its own tier", () => {
    const q = priceQuote({
      packageId: "private-sunrise",
      pax: 2,
      freeChildren: 0,
      addOnIds: ["snorkeling"],
      pickupId: null,
      pickupMode: "pickup",
    }, withReef);
    // 2 x 250,000 package, plus 2 x 150,000 snorkeling.
    expect(q.totalIdr).toBe(800_000);
  });

  it("charges a flat add-on once, not per person", () => {
    const q = quote({
      packageId: "sharing-sunrise",
      pax: 4,
      freeChildren: 0,
      addOnIds: ["underwater-camera"],
      pickupId: null,
      pickupMode: "pickup",
    });
    const camera = q.lines.find((l) => l.id === "addon:underwater-camera");
    expect(camera?.units).toBe(1);
    expect(camera?.totalIdr).toBe(250_000);
    expect(q.hasEstimates).toBe(true);
  });

  it("calculates breakfast add-on per person at 25,000 IDR", () => {
    const q = quote({
      packageId: "sharing-sunrise",
      pax: 3,
      freeChildren: 0,
      addOnIds: ["breakfast"],
      pickupId: null,
      pickupMode: "pickup",
    });
    const breakfast = q.lines.find((l) => l.id === "addon:breakfast");
    expect(breakfast?.units).toBe(3);
    expect(breakfast?.unitPriceIdr).toBe(25_000);
    expect(breakfast?.totalIdr).toBe(75_000);
  });


  it("adds the pickup surcharge once per booking", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 4, freeChildren: 0, addOnIds: [], pickupId: "ubud", pickupMode: "pickup" });
    expect(q.totalIdr).toBe(300_000 + 650_000);
    // Every area on the client's table is quoted with a "±".
    expect(q.hasEstimates).toBe(true);
  });

  // "Area Lainnya" has no fee to add, but the quote must not read as final.
  it("adds nothing for an area confirmed on WhatsApp, and flags the estimate", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 4, freeChildren: 0, addOnIds: [], pickupId: "lainnya", pickupMode: "pickup" });
    expect(q.lines.some((l) => l.id.startsWith("pickup:"))).toBe(false);
    expect(q.totalIdr).toBe(300_000);
    expect(q.hasEstimates).toBe(true);
  });

  // A guest who makes their own way to the meeting point owes no transfer,
  // even if they had already picked an area before changing their mind.
  it("drops the transfer charge when the guest comes on their own", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 4, freeChildren: 0, addOnIds: [], pickupId: "ubud", pickupMode: "self" });
    expect(q.lines.some((l) => l.id.startsWith("pickup:"))).toBe(false);
    expect(q.totalIdr).toBe(300_000);
  });

  it("charges nothing when every traveller is a free child", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 2, freeChildren: 2, addOnIds: ["breakfast"], pickupId: null, pickupMode: "pickup" });
    expect(q.chargeablePax).toBe(0);
    expect(q.totalIdr).toBe(0);
  });

  it("defaults perPerson add-ons like breakfast to pax count", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 3, freeChildren: 0, addOnIds: ["breakfast"], pickupId: null, pickupMode: "pickup" });
    expect(q.lines.find((l) => l.id === "addon:breakfast")?.units).toBe(3);
    expect(q.totalIdr).toBe(300_000);
  });

  it("allows configurable individual unit count for breakfast", () => {
    const q = quote({
      packageId: "sharing-sunrise",
      pax: 4,
      freeChildren: 0,
      addOnIds: ["breakfast"],
      addOnUnits: { breakfast: 2 },
      pickupId: null,
      pickupMode: "pickup",
    });
    const breakfastLine = q.lines.find((l) => l.id === "addon:breakfast");
    expect(breakfastLine?.units).toBe(2);
    expect(breakfastLine?.totalIdr).toBe(50_000);
    expect(q.totalIdr).toBe(350_000);
  });

  it("ignores an unknown add-on rather than throwing", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 2, freeChildren: 0, addOnIds: ["nope"], pickupId: null, pickupMode: "pickup" });
    expect(q.totalIdr).toBe(150_000);
  });

  // The operator can hide or delete an area while a guest still has it picked.
  it("ignores a pickup area that is no longer in the catalog", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 2, freeChildren: 0, addOnIds: [], pickupId: "gone", pickupMode: "pickup" });
    expect(q.totalIdr).toBe(150_000);
  });
});

describe("the activity trips sold on their own", () => {
  const swim = pkg("private-swim");
  const snorkel = pkg("private-snorkeling");

  it("follows the printed private boat sheet", () => {
    expect(resolveTier(1, swim.tiers)?.pricePerPersonIdr).toBe(500_000);
    expect(resolveTier(2, swim.tiers)?.pricePerPersonIdr).toBe(300_000);
    expect(resolveTier(5, swim.tiers)?.pricePerPersonIdr).toBe(200_000);
    expect(resolveTier(1, snorkel.tiers)?.pricePerPersonIdr).toBe(150_000);
    expect(resolveTier(2, snorkel.tiers)?.pricePerPersonIdr).toBe(150_000);
    expect(resolveTier(3, snorkel.tiers)?.pricePerPersonIdr).toBe(125_000);
  });

  it("prices a party of three on the reef", () => {
    const q = quote({ packageId: "private-snorkeling", pax: 3, freeChildren: 0, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    expect(q.totalIdr).toBe(375_000);
  });
});

describe("addOnsForPackage", () => {
  // Every package the site sells must be nameable, or the card renders the
  // word "undefined" where its title goes. Both languages are checked because
  // the operator now writes them by hand.
  it("keeps a name and a blurb in both languages for all six packages", () => {
    expect(seedCatalog.packages).toHaveLength(6);
    for (const p of seedCatalog.packages) {
      for (const text of [p.name, p.blurb]) {
        expect(text.id.trim()).not.toBe("");
        expect(text.en.trim()).not.toBe("");
      }
    }
  });

  it("does not sell a trip the activity it already includes", () => {
    const ids = (pkgId: string) =>
      addOnsForPackage(withReef, pkg(pkgId)).map((a) => a.id);

    // The full experience, the reef trip and the dolphin + reef trip already snorkel.
    expect(ids("private-all")).not.toContain("snorkeling");
    expect(ids("private-snorkeling")).not.toContain("snorkeling");
    expect(ids("private-dolphin-snorkeling")).not.toContain("snorkeling");

    // A swim trip and sunrise trip can still add the reef.
    expect(ids("private-swim")).toContain("snorkeling");
    expect(ids("private-sunrise")).toContain("snorkeling");
  });

  it("still leaves the boat-wide extras on offer", () => {
    expect(addOnsForPackage(seedCatalog, pkg("private-all")).map((a) => a.id)).toEqual([
      "underwater-camera",
      "breakfast",
    ]);
  });
});

describe("isFlatRate", () => {
  it("recognises the open trip and rejects a banded private boat", () => {
    expect(isFlatRate(sharing.tiers)).toBe(true);
    expect(isFlatRate(privateAll.tiers)).toBe(false);
  });

  it("rejects a single band that does not start at one person", () => {
    expect(isFlatRate([{ minPax: 2, maxPax: null, pricePerPersonIdr: 10 }])).toBe(false);
  });
});

describe("lowestRate", () => {
  it("finds the cheapest band", () => {
    expect(lowestRate(sharing.tiers)).toBe(75_000);
    expect(lowestRate(privateAll.tiers)).toBe(250_000);
  });
});
