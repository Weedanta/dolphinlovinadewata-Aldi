import { describe, expect, it } from "vitest";
import { addOnsForPackage } from "@/content/addons";
import { packageById, packages } from "@/content/packages";
import { chargeablePax, hasPickupAnswer, isFlatRate, lowestRate, quote, resolveTier } from "./pricing";
import type { PriceTier } from "@/content/types";

const sharing = packageById("sharing-sunrise")!;
const privateAll = packageById("private-all")!;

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
    [2, 400_000],
    [3, 350_000],
    [4, 300_000],
    [5, 275_000],
    [12, 275_000],
  ])("private all activities, %i pax costs %i each", (pax, expected) => {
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
    const q = quote({ packageId: "sharing-sunrise", pax: 4, freeChildren: 0, addOnIds: [], pickupId: "lovina", pickupMode: "pickup" });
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
    // Four pay, so the 4 person band applies at 300k, not the 5-plus at 275k.
    const q = quote({ packageId: "private-all", pax: 6, freeChildren: 2, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    expect(q.chargeablePax).toBe(4);
    expect(q.totalIdr).toBe(1_200_000);
  });

  it("adds a per-person add-on at its own tier", () => {
    const q = quote({
      packageId: "private-sunrise",
      pax: 2,
      freeChildren: 0,
      addOnIds: ["swimWithDolphin"],
      pickupId: null,
      pickupMode: "pickup",
    });
    // 2 x 250,000 package, plus 2 x 125,000 swim.
    expect(q.totalIdr).toBe(750_000);
  });

  it("charges a flat add-on once, not per person", () => {
    const q = quote({
      packageId: "sharing-sunrise",
      pax: 4,
      freeChildren: 0,
      addOnIds: ["underwaterCamera"],
      pickupId: null,
      pickupMode: "pickup",
    });
    const camera = q.lines.find((l) => l.id === "addon:underwaterCamera");
    expect(camera?.units).toBe(1);
    expect(camera?.totalIdr).toBe(150_000);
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
    expect(q.totalIdr).toBe(300_000 + 600_000);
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

  it("ignores an unknown add-on rather than throwing", () => {
    const q = quote({ packageId: "sharing-sunrise", pax: 2, freeChildren: 0, addOnIds: ["nope"], pickupId: null, pickupMode: "pickup" });
    expect(q.totalIdr).toBe(150_000);
  });
});

describe("the activity trips sold on their own", () => {
  const swim = packageById("private-swim")!;
  const snorkel = packageById("private-snorkeling")!;

  it("follows the printed private boat sheet", () => {
    expect(resolveTier(1, swim.tiers)?.pricePerPersonIdr).toBe(125_000);
    expect(resolveTier(2, swim.tiers)?.pricePerPersonIdr).toBe(125_000);
    expect(resolveTier(3, swim.tiers)?.pricePerPersonIdr).toBe(100_000);
    expect(resolveTier(1, snorkel.tiers)?.pricePerPersonIdr).toBe(150_000);
    expect(resolveTier(2, snorkel.tiers)?.pricePerPersonIdr).toBe(150_000);
    expect(resolveTier(3, snorkel.tiers)?.pricePerPersonIdr).toBe(100_000);
  });

  it("prices a party of three on the reef", () => {
    const q = quote({ packageId: "private-snorkeling", pax: 3, freeChildren: 0, addOnIds: [], pickupId: null, pickupMode: "pickup" });
    expect(q.totalIdr).toBe(300_000);
  });
});

describe("addOnsForPackage", () => {
  // Every package the site sells must be nameable, or the card renders the
  // word "undefined" where its title goes. The cast at the call site hides
  // this from the compiler, so it is checked here instead.
  it("keeps a name and a blurb for all five packages", async () => {
    const { id } = await import("@/content/dictionaries/id");
    const { en } = await import("@/content/dictionaries/en");
    expect(packages).toHaveLength(5);
    for (const dict of [id, en]) {
      for (const pkg of packages) {
        expect(dict.packageNames[pkg.id as keyof typeof dict.packageNames]).toBeTruthy();
        expect(dict.packageBlurbs[pkg.id as keyof typeof dict.packageBlurbs]).toBeTruthy();
      }
    }
  });

  it("does not sell a trip the activity it already includes", () => {
    const ids = (pkgId: string) =>
      addOnsForPackage(packageById(pkgId)!).map((a) => a.id);

    // The all-activities trip already swims and snorkels.
    expect(ids("private-all")).not.toContain("swimWithDolphin");
    expect(ids("private-all")).not.toContain("snorkeling");

    // A swim trip can still add the reef, and the reef trip can add the swim.
    expect(ids("private-swim")).toContain("snorkeling");
    expect(ids("private-swim")).not.toContain("swimWithDolphin");
    expect(ids("private-snorkeling")).toContain("swimWithDolphin");
    expect(ids("private-snorkeling")).not.toContain("snorkeling");

    // The sunrise trip does neither, so it may be offered both.
    expect(ids("private-sunrise")).toEqual(
      expect.arrayContaining(["swimWithDolphin", "snorkeling"]),
    );
  });

  it("still leaves the boat-wide extras on offer", () => {
    expect(addOnsForPackage(packageById("private-all")!).map((a) => a.id)).toEqual([
      "underwaterCamera",
      "privateCar",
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
    expect(lowestRate(privateAll.tiers)).toBe(275_000);
  });
});
