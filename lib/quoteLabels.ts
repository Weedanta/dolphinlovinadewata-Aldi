import type { Catalog, Locale } from "@/content/types";
import { addOnById, packageById, pickupById } from "./catalog/select";
import { pickText } from "./catalog/text";
import type { Dictionary } from "./i18n";

/**
 * Turns a quote line id back into something a person can read. Shared by the
 * running summary and the review step, so a line is named the same way in both.
 */
export function lineLabel(
  id: string,
  catalog: Catalog,
  dict: Dictionary,
  locale: Locale,
): string {
  const [kind, value] = id.split(":");

  if (kind === "package") {
    const pkg = packageById(catalog, value);
    return pkg ? pickText(pkg.name, locale) : value;
  }
  if (kind === "addon") {
    const addOn = addOnById(catalog, value);
    return addOn ? pickText(addOn.name, locale) : value;
  }
  if (kind === "pickup") {
    const area = pickupById(catalog, value);
    return area
      ? `${dict.booking.runningPickup} (${area.name})`
      : dict.booking.runningPickup;
  }
  return id;
}
