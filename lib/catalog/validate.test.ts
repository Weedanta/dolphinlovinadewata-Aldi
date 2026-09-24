import { describe, expect, it } from "vitest";
import type { PriceTier } from "@/content/types";
import { seedCatalog } from "./seed";
import {
  idError,
  isSlug,
  slugify,
  validateAddOn,
  validatePackage,
  validatePickup,
  validateTiers,
} from "./validate";

const t = (minPax: number, maxPax: number | null, price: number): PriceTier => ({
  minPax,
  maxPax,
  pricePerPersonIdr: price,
});

describe("validateTiers", () => {
  it("accepts the printed private-boat ladder", () => {
    expect(validateTiers([t(1, 1, 350_000), t(2, 2, 250_000), t(3, null, 200_000)])).toBeNull();
  });
  it("accepts a single open band", () => {
    expect(validateTiers([t(1, null, 75_000)])).toBeNull();
  });
  it("rejects an empty list", () => {
    expect(validateTiers([])).not.toBeNull();
  });
  it("requires the first band to start at one person", () => {
    expect(validateTiers([t(2, null, 100)])).not.toBeNull();
  });
  it("rejects a gap between bands", () => {
    expect(validateTiers([t(1, 2, 100), t(4, null, 90)])).not.toBeNull();
  });
  it("rejects overlapping bands", () => {
    expect(validateTiers([t(1, 3, 100), t(3, null, 90)])).not.toBeNull();
  });
  it("requires the last band to be open ended, so every party size has a price", () => {
    expect(validateTiers([t(1, 4, 100)])).not.toBeNull();
  });
  it("rejects an open band in the middle", () => {
    expect(validateTiers([t(1, null, 100), t(2, null, 90)])).not.toBeNull();
  });
  it("rejects a ceiling below its own floor", () => {
    expect(validateTiers([t(1, 0, 100), t(1, null, 90)])).not.toBeNull();
  });
  it.each([0, -5, 1.5, Number.NaN])("rejects a price of %s", (price) => {
    expect(validateTiers([t(1, null, price)])).not.toBeNull();
  });
});

describe("isSlug", () => {
  it.each(["private-all", "a", "x9-y"])("accepts %s", (id) => expect(isSlug(id)).toBe(true));
  it.each(["", "Private", "a b", "-a", "a-", "a--b", "x".repeat(61)])("rejects %j", (id) =>
    expect(isSlug(id)).toBe(false),
  );
});

describe("idError", () => {
  it("accepts a good id and names the problem with a bad one", () => {
    expect(idError("private-all")).toBeNull();
    expect(idError("Bad Id")).not.toBeNull();
  });
  it("refuses the id that the create URL already uses", () => {
    expect(idError("new")).not.toBeNull();
  });
});

describe("slugify", () => {
  it.each([
    ["Snorkeling at the Reef!", "snorkeling-at-the-reef"],
    ["  Canggu & Seminyak ", "canggu-seminyak"],
    ["Café Sarapan", "cafe-sarapan"],
    ["", ""],
  ])("turns %j into %j", (text, expected) => {
    expect(slugify(text)).toBe(expected);
  });
  it("never runs past the id length limit or ends on a hyphen", () => {
    const slug = slugify("a".repeat(58) + " b c d");
    expect(slug.length).toBeLessThanOrEqual(60);
    expect(slug.endsWith("-")).toBe(false);
  });
});

describe("validatePackage", () => {
  const { photoUrl, ...clean } = { ...seedCatalog.packages[0], photoPath: null as string | null };
  void photoUrl;

  it("accepts a seeded package", () => {
    expect(validatePackage(clean).ok).toBe(true);
  });
  it("needs both languages for the name", () => {
    const r = validatePackage({ ...clean, name: { id: "x", en: " " } });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors["name.en"]).toBeTruthy();
  });
  it("needs both languages for every include line", () => {
    const r = validatePackage({ ...clean, includes: [{ id: "ok", en: "" }] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors["includes.0.en"]).toBeTruthy();
  });
  it("reports tier problems under `tiers`", () => {
    const r = validatePackage({ ...clean, tiers: [] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.tiers).toBeTruthy();
  });
  it("rejects an unknown activity and a duplicate one", () => {
    // @ts-expect-error deliberately outside the union
    expect(validatePackage({ ...clean, activities: ["flying"] }).ok).toBe(false);
    expect(validatePackage({ ...clean, activities: ["swim", "swim"] }).ok).toBe(false);
  });
  it("rejects a bad id and an absurd duration", () => {
    expect(validatePackage({ ...clean, id: "Bad Id" }).ok).toBe(false);
    expect(validatePackage({ ...clean, durationMinutes: 5 }).ok).toBe(false);
  });
});

describe("validateAddOn", () => {
  const [snorkel, camera] = seedCatalog.addOns.map(({ photoUrl, ...rest }) => {
    void photoUrl;
    return { ...rest, photoPath: null };
  });

  it("accepts seeded add-ons of every pricing kind", () => {
    expect(validateAddOn(snorkel).ok).toBe(true);
    expect(validateAddOn(camera).ok).toBe(true);
  });
  it("rejects a flat price of zero", () => {
    expect(validateAddOn({ ...camera, pricing: { kind: "flat", priceIdr: 0 } }).ok).toBe(false);
  });
  it("applies the tier rules to a tiered add-on", () => {
    const r = validateAddOn({ ...snorkel, pricing: { kind: "tiered", tiers: [] } });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors["pricing.tiers"]).toBeTruthy();
  });
  it("needs at least one boat", () => {
    expect(validateAddOn({ ...camera, boats: [] }).ok).toBe(false);
  });
  it("rejects an icon outside the list", () => {
    expect(validateAddOn({ ...camera, icon: "Rocket" as never }).ok).toBe(false);
  });
});

describe("validatePickup", () => {
  const { photoUrl, ...seeded } = seedCatalog.pickups[0];
  void photoUrl;
  const area = { ...seeded, photoPath: null };

  it("accepts a seeded area", () => expect(validatePickup(area).ok).toBe(true));
  it("rejects a negative surcharge and an empty name", () => {
    expect(validatePickup({ ...area, surchargeIdr: -1 }).ok).toBe(false);
    expect(validatePickup({ ...area, name: " " }).ok).toBe(false);
  });
});
