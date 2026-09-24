/** The ceiling the operator asked for, and the one the storage bucket enforces too. */
export const MAX_BYTES = 2 * 1024 * 1024;
export const EDGE_STEPS = [1600, 1280, 1024, 800] as const;
export const QUALITY_STEPS = [0.85, 0.75, 0.65, 0.55, 0.45] as const;
const MAX_INPUT_BYTES = 40 * 1024 * 1024;

export class ImageTooLargeError extends Error {
  constructor() {
    super("Foto tidak bisa dikecilkan sampai 2 MB. Coba foto lain atau resolusi lebih rendah.");
    this.name = "ImageTooLargeError";
  }
}

export type Encoder = (width: number, height: number, quality: number) => Promise<Blob>;

export function scaleToFit(width: number, height: number, maxEdge: number) {
  const long = Math.max(width, height);
  if (long <= maxEdge) return { width, height };
  const k = maxEdge / long;
  return { width: Math.round(width * k), height: Math.round(height * k) };
}

/**
 * Tries the largest size at the best quality first, lowers quality down to a
 * floor, and only then lowers the size. Stops at the first result that fits.
 *
 * The encoder is passed in so the search can be tested without a browser.
 */
export async function fitUnderLimit(
  size: { width: number; height: number },
  encode: Encoder,
  maxBytes: number = MAX_BYTES,
): Promise<Blob> {
  for (const edge of EDGE_STEPS) {
    const target = scaleToFit(size.width, size.height, edge);
    for (const quality of QUALITY_STEPS) {
      const blob = await encode(target.width, target.height, quality);
      if (blob.size <= maxBytes) return blob;
    }
  }
  throw new ImageTooLargeError();
}

/**
 * Browser only. Decodes with the EXIF orientation applied, so a phone photo is
 * not saved on its side, and re-encodes as WebP (JPEG where the browser cannot
 * encode WebP) until the result is at most 2 MB.
 */
export async function compressImage(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/")) throw new Error("File harus berupa gambar.");
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error("File terlalu besar untuk diproses (maks. 40 MB).");
  }

  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    const canvas = document.createElement("canvas");
    const encode: Encoder = async (width, height, quality) => {
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Browser tidak mendukung pemrosesan gambar.");
      ctx.drawImage(bitmap, 0, 0, width, height);

      const toBlob = (type: string) =>
        new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

      const webp = await toBlob("image/webp");
      if (webp && webp.type === "image/webp") return webp;
      const jpeg = await toBlob("image/jpeg");
      if (!jpeg) throw new Error("Gagal memproses gambar.");
      return jpeg;
    };
    return await fitUnderLimit({ width: bitmap.width, height: bitmap.height }, encode);
  } finally {
    bitmap.close();
  }
}
