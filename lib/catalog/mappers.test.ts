import { describe, expect, it } from "vitest";
import {
  addOnToRow,
  mapAddOnRow,
  mapPackageRow,
  mapPickupRow,
  packageToRow,
  photoPathFromUrl,
  photoUrlFor,
  pickupToRow,
} from "./mappers";
import { seedCatalog } from "./seed";

const BASE = "https://x.supabase.co";
const stamps = { created_at: "", updated_at: "" };

describe("photoUrlFor", () => {
  it("builds the public storage URL", () => {
    expect(photoUrlFor("a/b.webp", BASE)).toBe(
      `${BASE}/storage/v1/object/public/package-photos/a/b.webp`,
    );
  });
  it("is null when there is no photo", () => {
    expect(photoUrlFor(null, BASE)).toBeNull();
  });
});

describe("photoPathFromUrl", () => {
  it("is the inverse of photoUrlFor", () => {
    expect(photoPathFromUrl(photoUrlFor("private-all-abc.webp", BASE))).toBe("private-all-abc.webp");
  });
  it("is null with no photo, or with a URL that is not in the bucket", () => {
    expect(photoPathFromUrl(null)).toBeNull();
    expect(photoPathFromUrl("https://elsewhere.test/a.jpg")).toBeNull();
  });
});

describe("package round trip", () => {
  it("survives domain -> row -> domain", () => {
    const pkg = seedCatalog.packages[2];
    const { photoUrl, ...rest } = pkg;
    void photoUrl;
    const row = packageToRow({ ...rest, photoPath: "private-all-abc.webp" });
    const back = mapPackageRow({ ...row, ...stamps } as never, BASE);
    expect(back).toEqual({ ...pkg, photoUrl: photoUrlFor("private-all-abc.webp", BASE) });
  });

  it("returns null for a row whose tiers are corrupt, instead of throwing", () => {
    const { photoUrl, ...rest } = seedCatalog.packages[0];
    void photoUrl;
    const row = packageToRow({ ...rest, photoPath: null });
    expect(mapPackageRow({ ...row, tiers: "nope", ...stamps } as never, BASE)).toBeNull();
  });
});

describe("add-on round trip", () => {
  it.each(seedCatalog.addOns)("keeps $id intact", (addOn) => {
    const { photoUrl, ...rest } = addOn;
    void photoUrl;
    const row = addOnToRow({ ...rest, photoPath: "addon-abc.webp" });
    expect(mapAddOnRow({ ...row, ...stamps } as never, BASE)).toEqual({
      ...addOn,
      photoUrl: photoUrlFor("addon-abc.webp", BASE),
    });
  });

  it("falls back to the star when the stored icon is unknown", () => {
    const { photoUrl, ...rest } = seedCatalog.addOns[0];
    void photoUrl;
    const row = addOnToRow({ ...rest, photoPath: null });
    expect(mapAddOnRow({ ...row, icon: "Nope", ...stamps } as never, BASE)?.icon).toBe("Star");
  });

  it("returns null when pricing is not one of the three kinds", () => {
    const { photoUrl, ...rest } = seedCatalog.addOns[1];
    void photoUrl;
    const row = addOnToRow({ ...rest, photoPath: null });
    expect(mapAddOnRow({ ...row, pricing: { kind: "??" }, ...stamps } as never, BASE)).toBeNull();
  });
});

describe("pickup round trip", () => {
  it.each(seedCatalog.pickups)("keeps $id intact", (area) => {
    const { photoUrl, ...rest } = area;
    void photoUrl;
    const row = pickupToRow({ ...rest, photoPath: null });
    expect(mapPickupRow({ ...row, ...stamps } as never, BASE)).toEqual(area);
  });
});
