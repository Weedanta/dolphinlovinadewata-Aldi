import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { sharePhotos } from "@/content/gallery";
import { site } from "@/content/site";
import type { Catalog, Locale } from "@/content/types";
import { getDictionary } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";
import { fillPrice, shareCardSize } from "@/lib/seo";

/**
 * Cuts a photograph to the card and lays the drawn overlay over it, as a JPEG.
 *
 * JPEG rather than the PNG the image renderer returns. A photograph stored
 * losslessly at 1200x630 weighs well over a megabyte, and WhatsApp, where this
 * link is pasted most, drops a preview image much heavier than about 300 KB.
 * The crop is taken from the centre, which is where every share photograph in
 * content/gallery.ts keeps its subject.
 */
export async function composeShareCard(photoPath: string, overlay: Buffer): Promise<Buffer> {
  return sharp(photoPath)
    .resize(shareCardSize.width, shareCardSize.height, { fit: "cover", position: "centre" })
    .composite([{ input: overlay }])
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();
}

/*
  Plus Jakarta Sans is the site's face, so the card asks for it, but the card
  must never be the reason a build fails. If the fetch does not come back the
  renderer falls through to the font bundled with it, and the only difference
  is the shape of the letters. Every card drawn in one process shares the one
  request.
*/
let displayFont: Promise<ArrayBuffer | null> | undefined;

async function fetchDisplayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());
    const url = css.match(/src:\s*url\((https:[^)]+\.ttf)\)/)?.[1];
    return url ? await fetch(url).then((res) => res.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

function loadDisplayFont(): Promise<ArrayBuffer | null> {
  displayFont = displayFont ?? fetchDisplayFont();
  return displayFont;
}

/*
  The mark, the name, the page title and the starting price, drawn on a
  transparent ground so the photograph shows through. The wash is dark along
  the top edge behind the name, clear through the middle where the subject
  sits, and deep water under the title, so the words hold on any photograph.

  The colours are midnight and paper from the palette, written out because the
  card is drawn outside the page and cannot read the custom properties in
  globals.css.
*/
async function drawOverlay(locale: Locale, key: RouteKey, catalog: Catalog): Promise<Buffer> {
  const dict = getDictionary(locale);
  const [mark, font] = await Promise.all([
    readFile(path.join(process.cwd(), "public/brand/logo-mark.png")),
    loadDisplayFont(),
  ]);

  const overlay = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 64px 56px",
          backgroundImage:
            "linear-gradient(180deg, rgba(4,24,46,0.62) 0%, rgba(4,24,46,0) 26%, rgba(4,24,46,0) 42%, rgba(4,24,46,0.92) 100%)",
          color: "#f5f2ea",
          fontFamily: "Jakarta",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${mark.toString("base64")}`}
            width={60}
            height={60}
            alt=""
          />
          <div
            style={{
              display: "flex",
              marginLeft: 18,
              fontSize: 24,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.04,
              // Looser than the site's -0.042em: the card renderer narrows the
              // word spaces along with the letters, and "About Us" read as one word.
              letterSpacing: "-0.02em",
            }}
          >
            {dict.meta[key].title}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 30,
              color: "rgba(245,242,234,0.84)",
            }}
          >
            {key === "stay" ? dict.share.stayTagline : fillPrice(dict.share.tagline, catalog)}
          </div>
        </div>
      </div>
    ),
    {
      ...shareCardSize,
      fonts: font
        ? [{ name: "Jakarta", data: font, weight: 700 as const, style: "normal" as const }]
        : undefined,
    },
  );

  return Buffer.from(await overlay.arrayBuffer());
}

/** One page's share card in one language, as JPEG bytes. */
export async function renderShareCard(
  locale: Locale,
  key: RouteKey,
  catalog: Catalog,
): Promise<Buffer> {
  const photo = path.join(process.cwd(), "public", sharePhotos[key].src);
  return composeShareCard(photo, await drawOverlay(locale, key, catalog));
}
