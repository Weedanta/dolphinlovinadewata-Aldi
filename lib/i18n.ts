import { en } from "@/content/dictionaries/en";
import { id, type Dictionary } from "@/content/dictionaries/id";
import type { Currency, Locale } from "@/content/types";

export const locales = ["id", "en"] as const;
export const defaultLocale: Locale = "id";

const dictionaries: Record<Locale, Dictionary> = { id, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Indonesian visitors default to rupiah, everyone else to dollars. */
export function defaultCurrency(locale: Locale): Currency {
  return locale === "id" ? "IDR" : "USD";
}

/** Swaps the locale segment of a path, keeping the rest of the route intact. */
export function localizePath(path: string, locale: Locale): string {
  const segments = path.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }
  return `/${segments.join("/")}`;
}

/** Picks the best locale from an Accept-Language header. */
export function matchLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.trim().toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (base === "id" || base === "in") return "id";
    if (base === "en") return "en";
  }
  return defaultLocale;
}

export type { Dictionary };
