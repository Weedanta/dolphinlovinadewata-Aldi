import type { Locale, LocalizedText } from "@/content/types";

/** The text for a locale, borrowing the other language rather than printing a blank. */
export function pickText(text: LocalizedText, locale: Locale): string {
  const primary = text[locale].trim();
  if (primary) return primary;
  return (locale === "id" ? text.en : text.id).trim();
}
