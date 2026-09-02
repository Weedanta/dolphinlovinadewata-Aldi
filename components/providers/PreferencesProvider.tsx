"use client";

import { createContext, useContext, useMemo } from "react";
import type { Currency, Locale } from "@/content/types";
import { defaultCurrency } from "@/lib/i18n";

type PreferencesValue = {
  locale: Locale;
  currency: Currency;
  /** Rupiah per dollar, fetched live on the server and passed down here. */
  usdRate: number;
};

const PreferencesContext = createContext<PreferencesValue | null>(null);

/**
 * Locale and currency move together now.
 *
 * They were separate controls, which put four words and two currency codes in
 * the header for a decision nobody was actually making twice. In practice an
 * Indonesian visitor wants Indonesian and rupiah, and everyone else wants
 * English and a dollar figure to orient by, so the language switch carries
 * both and the header gets back to two letters.
 */
export function PreferencesProvider({
  locale,
  usdRate,
  children,
}: {
  locale: Locale;
  usdRate: number;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({ locale, currency: defaultCurrency(locale), usdRate }),
    [locale, usdRate],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesValue {
  const value = useContext(PreferencesContext);
  if (!value) {
    throw new Error("usePreferences must be used inside PreferencesProvider");
  }
  return value;
}
