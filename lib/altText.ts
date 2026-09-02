import type { Dictionary } from "@/lib/i18n";

/**
 * Resolves a photograph's alt key against the reader's language.
 *
 * Every photograph on the site carries an altKey rather than a sentence, so a
 * picture is described once per language in the dictionary instead of once per
 * place it happens to be used. This is the single lookup, kept here so no
 * component has to repeat the `as keyof typeof` cast.
 */
export function photoAlt(dict: Dictionary, altKey: string): string {
  return dict.gallery.alt[altKey as keyof typeof dict.gallery.alt] ?? "";
}
