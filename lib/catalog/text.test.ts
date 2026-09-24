import { describe, expect, it } from "vitest";
import { pickText } from "./text";

describe("pickText", () => {
  const t = { id: "Halo", en: "Hello" };

  it("returns the text for the locale", () => {
    expect(pickText(t, "id")).toBe("Halo");
    expect(pickText(t, "en")).toBe("Hello");
  });

  it("falls back to the other language when one side is empty", () => {
    expect(pickText({ id: "", en: "Hello" }, "id")).toBe("Hello");
    expect(pickText({ id: "Halo", en: "  " }, "en")).toBe("Halo");
  });
});
