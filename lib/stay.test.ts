import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { heroSlides } from "@/content/gallery";
import { stayFacilities, stayHighlights, stayPhotos, stayRoomCount } from "@/content/stay";
import { photoAlt } from "./altText";
import { seedCatalog } from "./catalog/seed";
import { getDictionary, locales } from "./i18n";
import { formatDisplayDate } from "./date";
import { quote, stayCheckInDate, type Selection } from "./pricing";
import { viewQuote } from "./quoteView";
import { pageTitle, sitemapEntries } from "./seo";
import { buildWhatsAppMessage, whatsAppLink } from "./whatsapp";

const onDisk = (src: string) => existsSync(path.join(process.cwd(), "public", src));

describe.each(locales)("the rooms, in %s", (locale) => {
  const dict = getDictionary(locale);

  it("gives every hero photograph a slide of copy", () => {
    expect(dict.hero.slides).toHaveLength(heroSlides.length);
  });

  it("describes every photograph", () => {
    for (const photo of stayPhotos) expect(photoAlt(dict, photo.altKey), photo.src).not.toBe("");
  });

  it("has copy for every facility and hero fact", () => {
    for (const { id } of stayFacilities) expect(dict.stay.facilities).toHaveProperty(id);
    for (const { id } of stayHighlights) expect(dict.hero.highlights).toHaveProperty(id);
  });

  it("keeps the search title and description short enough not to be cut", () => {
    expect(pageTitle(locale, "stay").length).toBeLessThanOrEqual(60);
    expect(dict.meta.stay.description.length).toBeLessThanOrEqual(160);
  });

  it("states the room count the structured data states", () => {
    expect(dict.stay.features[2].title).toContain(String(stayRoomCount));
  });

  it("opens WhatsApp with the question written, line breaks included", () => {
    const text = new URL(whatsAppLink(dict.stay.whatsappMessage)).searchParams.get("text");
    expect(text).toBe(dict.stay.whatsappMessage);
  });

  it("asks for a room in the trip message without touching the total", () => {
    const trip: Selection = {
      date: "2027-03-01",
      packageId: "private-all",
      pax: 2,
      freeChildren: 0,
      addOnIds: [],
      pickupId: null,
      pickupMode: "self",
    };
    const send = (selection: Selection) => {
      const view = viewQuote(quote(selection, seedCatalog), "IDR");
      return {
        total: view.displayTotal,
        text: buildWhatsAppMessage(selection, view, dict, locale, "IDR", seedCatalog),
      };
    };
    const without = send(trip);
    const withRoom = send({ ...trip, stay: "before" });
    const sameDay = send({ ...trip, stay: "tripDay" });

    expect(withRoom.total).toBe(without.total);
    expect(without.text).not.toContain(dict.whatsapp.stayRequest);
    expect(withRoom.text).toContain(dict.whatsapp.stayRequest);
    // H-1 of the first of March is the last of February.
    expect(withRoom.text).toContain(formatDisplayDate("2027-02-28", locale));
    expect(withRoom.text).toContain(dict.stay.checkIn.before.message);
    expect(sameDay.text).not.toContain(formatDisplayDate("2027-02-28", locale));
    expect(sameDay.text).toContain(dict.stay.checkIn.tripDay.message);
    expect(stayCheckInDate({ ...trip, date: null, stay: "before" })).toBeNull();
    expect(withRoom.text).toContain(dict.whatsapp.totalWithoutStay);
  });
});

it("points at photographs that exist", () => {
  for (const { src } of [...heroSlides, ...stayPhotos]) expect(onDisk(src), src).toBe(true);
});

it("lists the rooms page in the sitemap in both languages", () => {
  const urls = sitemapEntries().map((entry) => entry.url);
  for (const locale of locales) {
    expect(urls.some((url) => url.endsWith(`/${locale}/penginapan`))).toBe(true);
  }
});
