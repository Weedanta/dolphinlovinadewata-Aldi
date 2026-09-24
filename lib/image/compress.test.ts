import { describe, expect, it, vi } from "vitest";
import {
  EDGE_STEPS,
  type Encoder,
  fitUnderLimit,
  ImageTooLargeError,
  MAX_BYTES,
  QUALITY_STEPS,
  scaleToFit,
} from "./compress";

const blobOf = (bytes: number) => new Blob([new Uint8Array(bytes)]);

describe("scaleToFit", () => {
  it("scales the long edge down and keeps the ratio", () => {
    expect(scaleToFit(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 });
    expect(scaleToFit(3000, 4000, 1600)).toEqual({ width: 1200, height: 1600 });
  });

  it("never upscales", () => {
    expect(scaleToFit(800, 600, 1600)).toEqual({ width: 800, height: 600 });
  });
});

describe("fitUnderLimit", () => {
  it("returns the first attempt when it already fits", async () => {
    const encode = vi.fn(async () => blobOf(1000));
    const out = await fitUnderLimit({ width: 4000, height: 3000 }, encode);
    expect(out.size).toBe(1000);
    expect(encode).toHaveBeenCalledTimes(1);
    expect(encode).toHaveBeenCalledWith(1600, 1200, QUALITY_STEPS[0]);
  });

  it("lowers quality before it lowers the dimensions", async () => {
    const sizes = [MAX_BYTES + 1, MAX_BYTES + 1, MAX_BYTES - 1];
    const encode = vi.fn<Encoder>(async () => blobOf(sizes.shift()!));
    await fitUnderLimit({ width: 4000, height: 3000 }, encode);
    expect(encode.mock.calls.map((c) => [c[0], c[2]])).toEqual([
      [1600, QUALITY_STEPS[0]],
      [1600, QUALITY_STEPS[1]],
      [1600, QUALITY_STEPS[2]],
    ]);
  });

  it("moves to the next size once the quality floor is reached", async () => {
    let call = 0;
    const encode = vi.fn<Encoder>(async () =>
      blobOf(call++ < QUALITY_STEPS.length ? MAX_BYTES + 1 : 10),
    );
    await fitUnderLimit({ width: 4000, height: 3000 }, encode);
    expect(encode.mock.calls.at(-1)![0]).toBe(scaleToFit(4000, 3000, EDGE_STEPS[1]).width);
  });

  it("accepts exactly the limit", async () => {
    const out = await fitUnderLimit({ width: 100, height: 100 }, async () => blobOf(MAX_BYTES));
    expect(out.size).toBe(MAX_BYTES);
  });

  it("gives up with ImageTooLargeError when nothing fits", async () => {
    await expect(
      fitUnderLimit({ width: 4000, height: 3000 }, async () => blobOf(MAX_BYTES + 1)),
    ).rejects.toBeInstanceOf(ImageTooLargeError);
  });
});
