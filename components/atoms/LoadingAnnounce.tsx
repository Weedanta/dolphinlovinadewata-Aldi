"use client";

import { usePathname } from "next/navigation";
import { getDictionary, isLocale, defaultLocale } from "@/lib/i18n";

/**
 * The one thing a skeleton screen says out loud.
 *
 * A `loading.tsx` file is handed no params, so it cannot be told which language
 * it is standing in for. The locale is the first segment of the path, which is
 * the only place it exists at that moment, so this reads it from there.
 */
export function LoadingAnnounce() {
  const pathname = usePathname() ?? "";
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  const locale = isLocale(first) ? first : defaultLocale;

  return <span className="sr-only">{getDictionary(locale).common.loading}</span>;
}
