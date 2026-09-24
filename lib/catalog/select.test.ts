import { describe, expect, it } from "vitest";
import { seedCatalog as c } from "./seed";
import {
  addOnsForPackage,
  cheapestRateIdr,
  defaultPackageId,
  MEETING_MINUTES,
  packageById,
  packagesForBoat,
  pickupById,
  pickupMinutes,
  rateRangeIdr,
  resolvePickupId,
} from "./select";

describe("lookups", () => {
  it("finds by id and filters by boat", () => {
    expect(packageById(c, "private-all")?.boat).toBe("private");
    expect(packageById(c, "nope")).toBeUndefined();
    expect(packagesForBoat(c, "sharing").map((p) => p.id)).toEqual(["sharing-sunrise"]);
    expect(packagesForBoat(c, "private")).toHaveLength(5);
  });

  it("does not sell an add-on for an activity the package already includes", () => {
    // The live sheet has no reef extra, so one is put back for this rule.
    const reef = { ...c.addOns[0], id: "snorkeling", boats: ["private" as const], coversActivity: "snorkeling" as const };
    const withReef = { ...c, addOns: [reef, ...c.addOns] };
    const ids = (id: string) => addOnsForPackage(withReef, packageById(c, id)!).map((a) => a.id);
    expect(ids("private-all")).toEqual(["underwater-camera", "breakfast"]);
    expect(ids("private-snorkeling")).not.toContain("snorkeling");
    expect(ids("private-sunrise")).toContain("snorkeling");
    expect(ids("sharing-sunrise")).not.toContain("snorkeling"); // private boats only
  });

  it("prefers private-all as the default, then the first package, then empty", () => {
    expect(defaultPackageId(c)).toBe("private-all");
    expect(
      defaultPackageId({ ...c, packages: c.packages.filter((p) => p.id !== "private-all") }),
    ).toBe("sharing-sunrise");
    expect(defaultPackageId({ ...c, packages: [] })).toBe("");
  });

  it("reports the price range and survives an empty catalog", () => {
    expect(cheapestRateIdr(c)).toBe(75_000);
    expect(rateRangeIdr(c)).toEqual({ low: 75_000, high: 550_000 });
    expect(cheapestRateIdr({ ...c, packages: [] })).toBe(0);
  });

  it("keeps the meeting time and pickup arithmetic", () => {
    expect(MEETING_MINUTES).toBe(345);
    expect(pickupMinutes(pickupById(c, "ubud")!)).toBe(345 - 180);
  });

  it("drops a pickup id that no longer exists", () => {
    expect(resolvePickupId(c, "ubud")).toBe("ubud");
    expect(resolvePickupId(c, "gone")).toBeNull();
    expect(resolvePickupId(c, null)).toBeNull();
  });
});
