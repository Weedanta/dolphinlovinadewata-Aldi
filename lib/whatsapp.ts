import { addOnById } from "@/content/addons";
import { packageById } from "@/content/packages";
import { MEETING_MINUTES, pickupById, pickupMinutes } from "@/content/pickups";
import { site } from "@/content/site";
import type { Currency, Locale } from "@/content/types";
import { formatClock, formatUnits } from "./currency";
import { formatDisplayDate } from "./date";
import type { Dictionary } from "./i18n";
import type { Selection } from "./pricing";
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
): string {
  const lines: string[] = [dict.whatsapp.greeting, ""];

  if (selection.date) {
    lines.push(`${dict.whatsapp.dateLine}: ${formatDisplayDate(selection.date, locale)}`);
  }

  const pkg = packageById(selection.packageId);
  if (pkg) {
    const name = dict.packageNames[pkg.id as keyof typeof dict.packageNames];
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
    const pickup = selection.pickupId ? pickupById(selection.pickupId) : null;
    if (pickup) {
      const areaName = pickupAreaName(pickup.id, locale);
      lines.push(`${dict.whatsapp.pickupLine}: ${areaName}`);
      lines.push(`${dict.whatsapp.pickupTimeLine}: ${formatClock(pickupMinutes(pickup))}`);
    }
  }

  const chosenAddOns = selection.addOnIds
    .map((addOnId) => addOnById(addOnId))
    .filter((addOn) => addOn !== undefined)
    .map((addOn) => dict.addOns.names[addOn.id as keyof typeof dict.addOns.names]);

  if (chosenAddOns.length > 0) {
    lines.push(`${dict.whatsapp.addOnsLine}: ${chosenAddOns.join(", ")}`);
  }

  if (view.displayTotal > 0) {
    lines.push("", `${dict.whatsapp.totalLine}: ${formatUnits(view.displayTotal, currency)}`);
  }

  lines.push("", dict.whatsapp.closing);
  return lines.join("\n");
}

export function whatsAppLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Pickup areas are proper nouns, so they are not translated, only listed. */
const areaNames: Record<string, string> = {
  lovina: "Lovina",
  kalibukbuk: "Kalibukbuk",
  singaraja: "Singaraja",
  seririt: "Seririt",
  munduk: "Munduk",
  bedugul: "Bedugul",
  ubud: "Ubud",
  canggu: "Canggu and Seminyak",
  kuta: "Kuta and the airport",
};

export function pickupAreaName(pickupId: string, locale: Locale): string {
  if (pickupId === "canggu") return locale === "id" ? "Canggu & Seminyak" : areaNames.canggu;
  if (pickupId === "kuta") return locale === "id" ? "Kuta & Bandara" : areaNames.kuta;
  return areaNames[pickupId] ?? pickupId;
}
