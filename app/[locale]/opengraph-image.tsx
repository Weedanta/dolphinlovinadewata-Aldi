import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { getDictionary, isLocale, locales } from "@/lib/i18n";

/**
 * The card WhatsApp, Facebook and X draw when someone pastes a link.
 *
 * It lives in the locale segment and is therefore inherited by every route
 * under it, so all six pages share one picture. That is deliberate: the card is
 * the business's face in a chat thread, not a per-page illustration, and a
 * different image per route would only make the brand harder to recognise.
 *
 * It is drawn rather than photographed. A photograph loses the name at the size
 * a chat client actually renders this, and the four colours plus the mark are
 * what the eye has to catch in a scrolling conversation.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, dolphin tour di Pantai Lovina, Bali Utara`;

/*
  Both cards are drawn at build time rather than on the first share. A chat
  client fetches this the moment someone pastes a link and gives up quickly, so
  the picture has to already exist.
*/
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/*
  Plus Jakarta Sans is the site's face, so the card asks for it, but the card
  must never be the reason a build fails. If the fetch does not come back the
  renderer falls through to the font bundled with the image runtime, and the
  only difference is the shape of the letters.
*/
async function displayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((res) => res.text());

    const url = css.match(/src:\s*url\((https:[^)]+\.ttf)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const known = isLocale(locale) ? locale : "id";
  const dict = getDictionary(known);

  const [mark, font] = await Promise.all([
    readFile(path.join(process.cwd(), "public/brand/logo-mark.png")),
    displayFont(),
  ]);

  const facts =
    known === "id"
      ? ["Open trip & private trip", "Titik kumpul 05.45", "Anak 0-5 tahun gratis"]
      : ["Open & private trips", "Meeting point 05.45", "Under-6s ride free"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#04182e",
          // The same lit-from-the-upper-right deep water the footer stands on.
          backgroundImage:
            "radial-gradient(100% 70% at 84% 0%, rgba(11,107,212,0.55) 0%, rgba(11,107,212,0) 62%), radial-gradient(80% 60% at 4% 100%, rgba(18,181,201,0.26) 0%, rgba(18,181,201,0) 62%)",
          color: "#f5f2ea",
          fontFamily: "Jakarta",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${mark.toString("base64")}`}
            width={104}
            height={104}
            alt=""
          />
          <div
            style={{
              display: "flex",
              marginLeft: 24,
              fontSize: 27,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#12b5c9",
            }}
          >
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              lineHeight: 1.04,
              letterSpacing: "-0.042em",
              maxWidth: 940,
            }}
          >
            {dict.hero.slides[0].heading}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 31,
              lineHeight: 1.45,
              maxWidth: 820,
              color: "rgba(245,242,234,0.72)",
            }}
          >
            {dict.footer.tagline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          {facts.map((fact, index) => (
            <div key={fact} style={{ display: "flex", alignItems: "center" }}>
              {index > 0 ? (
                <div
                  style={{
                    display: "flex",
                    width: 7,
                    height: 7,
                    margin: "0 22px",
                    borderRadius: 999,
                    backgroundColor: "#12b5c9",
                  }}
                />
              ) : null}
              <div style={{ display: "flex", fontSize: 26, color: "rgba(245,242,234,0.66)" }}>
                {fact}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: "Jakarta", data: font, weight: 700 as const, style: "normal" as const }]
        : undefined,
    },
  );
}
