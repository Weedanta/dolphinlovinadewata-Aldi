import { site } from "@/content/site";
import type { Catalog, Currency, Locale } from "@/content/types";
import {
  MEETING_MINUTES,
  addOnById,
  packageById,
  pickupById,
  pickupMinutes,
} from "./catalog/select";
import { pickText } from "./catalog/text";
import { formatClock, formatUnits } from "./currency";
import { formatDisplayDate } from "./date";
import type { Dictionary } from "./i18n";
import { stayCheckInDate, type Selection } from "./pricing";
import type { QuoteView } from "./quoteView";

/**
 * Turns a finished selection into a WhatsApp message the traveller can read
 * and edit before they send it. Nothing is submitted anywhere by us: the link
 * simply opens WhatsApp with the text prefilled.
 */
export function buildWhatsAppMessage(
  selection: Selection,
  view: QuoteView,
  dict: Dictionary,
  locale: Locale,
  currency: Currency,
  catalog: Catalog,
): string {
  const lines: string[] = [dict.whatsapp.greeting, ""];

  if (selection.date) {
    lines.push(`${dict.whatsapp.dateLine}: ${formatDisplayDate(selection.date, locale)}`);
  }

  const pkg = packageById(catalog, selection.packageId);
  if (pkg) {
    const name = pickText(pkg.name, locale);
    const boat = pkg.boat === "sharing" ? dict.packages.sharingTab : dict.packages.privateTab;
    lines.push(`${dict.whatsapp.packageLine}: ${name} (${boat})`);
  }

  lines.push(`${dict.whatsapp.paxLine}: ${selection.pax}`);
  if (selection.freeChildren > 0) {
    lines.push(`${dict.whatsapp.childrenLine}: ${selection.freeChildren}`);
  }

  /*
    A guest making their own way still says so in the message. Leaving the line
    out entirely would read to the captain as a guest who forgot to answer, and
    he would ring to ask where to send the driver.
  */
  if (selection.pickupMode === "self") {
    lines.push(`${dict.whatsapp.pickupLine}: ${dict.booking.pickupSelfAnswer}`);
    lines.push(`${dict.schedule.meeting}: ${formatClock(MEETING_MINUTES)}`);
  } else {
    const pickup = selection.pickupId ? pickupById(catalog, selection.pickupId) : null;
    if (pickup) {
      // Pickup areas are proper nouns, so they are not translated.
      lines.push(`${dict.whatsapp.pickupLine}: ${pickup.name}`);
      lines.push(
        `${dict.whatsapp.pickupTimeLine}: ${
          pickup.onRequest ? dict.hero.onRequestShort : `±${formatClock(pickupMinutes(pickup))}`
        }`,
      );
    }
  }

  const chosenAddOns = selection.addOnIds
    .map((addOnId) => {
      const addOn = addOnById(catalog, addOnId);
      if (!addOn) return null;
      const name = pickText(addOn.name, locale);
      if (addOn.pricing.kind === "perPerson") {
        const units = selection.addOnUnits?.[addOnId] ?? selection.pax;
        return `${name} (${units} ${dict.common.people})`;
      }
      return name;
    })
    .filter((name): name is string => Boolean(name));

  if (chosenAddOns.length > 0) {
    lines.push(`${dict.whatsapp.addOnsLine}: ${chosenAddOns.join(", ")}`);
  }

  // The owner reads both: which side of the trip, and the date it works out to.
  if (selection.stay) {
    const checkIn = stayCheckInDate(selection);
    const when = dict.stay.checkIn[selection.stay].message;
    lines.push(
      "",
      `${dict.whatsapp.stayLine}: ${when}${checkIn ? `, ${formatDisplayDate(checkIn, locale)}` : ""}`,
      dict.whatsapp.stayRequest,
    );
  }

  if (view.displayTotal > 0) {
    const total = `${dict.whatsapp.totalLine}: ${formatUnits(view.displayTotal, currency)}`;
    lines.push("", selection.stay ? `${total} (${dict.whatsapp.totalWithoutStay})` : total);
  }

  lines.push("", dict.whatsapp.closing);
  return lines.join("\n");
}

export function whatsAppLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
