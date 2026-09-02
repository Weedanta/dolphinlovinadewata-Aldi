"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { PickupMode, Selection } from "@/lib/pricing";

type QuoteValue = {
  selection: Selection;
  setPackage: (packageId: string) => void;
  setPickup: (pickupId: string | null) => void;
  setPickupMode: (mode: PickupMode) => void;
  setPax: (pax: number) => void;
  setFreeChildren: (count: number) => void;
  /** Sets both halves of the party at once, keeping pax and children in step. */
  setParty: (adults: number, children: number) => void;
  toggleAddOn: (addOnId: string) => void;
  clearAddOns: () => void;
};

const emptySelection: Selection = {
  packageId: "private-all",
  pax: 2,
  freeChildren: 0,
  addOnIds: [],
  pickupId: null,
  pickupMode: "pickup",
};

const QuoteContext = createContext<QuoteValue | null>(null);

/** Holds what the traveller has picked so far, shared by the hero and the booking page. */
export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [selection, setSelection] = useState<Selection>(emptySelection);

  const setPackage = useCallback((packageId: string) => {
    // Add-ons are boat specific, so switching boat clears anything that no
    // longer applies rather than silently charging for it.
    setSelection((prev) => ({ ...prev, packageId, addOnIds: [] }));
  }, []);

  const setPickup = useCallback((pickupId: string | null) => {
    // Choosing an area is itself a statement that you want collecting, so it
    // pulls the mode back with it. Otherwise a guest who switched to coming
    // alone and then browsed the areas would be quoted without their driver.
    setSelection((prev) => ({ ...prev, pickupId, pickupMode: "pickup" }));
  }, []);

  const setPickupMode = useCallback((pickupMode: PickupMode) => {
    // The area is dropped on the way to "self" rather than kept in reserve:
    // it is what the quote, the message and the summary all read from, and a
    // remembered area is one stale value away from putting a driver at a door
    // nobody asked for.
    setSelection((prev) => ({
      ...prev,
      pickupMode,
      pickupId: pickupMode === "self" ? null : prev.pickupId,
    }));
  }, []);

  const setPax = useCallback((pax: number) => {
    setSelection((prev) => {
      const next = Math.min(20, Math.max(1, pax));
      return {
        ...prev,
        pax: next,
        freeChildren: Math.min(prev.freeChildren, next),
      };
    });
  }, []);

  const setFreeChildren = useCallback((count: number) => {
    setSelection((prev) => ({
      ...prev,
      freeChildren: Math.min(prev.pax, Math.max(0, count)),
    }));
  }, []);

  const setParty = useCallback((adults: number, children: number) => {
    const safeAdults = Math.min(20, Math.max(1, adults));
    const safeChildren = Math.min(10, Math.max(0, children));
    setSelection((prev) => ({
      ...prev,
      pax: safeAdults + safeChildren,
      freeChildren: safeChildren,
    }));
  }, []);

  const toggleAddOn = useCallback((addOnId: string) => {
    setSelection((prev) => ({
      ...prev,
      addOnIds: prev.addOnIds.includes(addOnId)
        ? prev.addOnIds.filter((id) => id !== addOnId)
        : [...prev.addOnIds, addOnId],
    }));
  }, []);

  const clearAddOns = useCallback(() => {
    setSelection((prev) => ({ ...prev, addOnIds: [] }));
  }, []);

  const value = useMemo(
    () => ({
      selection,
      setPackage,
      setPickup,
      setPickupMode,
      setPax,
      setFreeChildren,
      setParty,
      toggleAddOn,
      clearAddOns,
    }),
    [
      selection,
      setPackage,
      setPickup,
      setPickupMode,
      setPax,
      setFreeChildren,
      setParty,
      toggleAddOn,
      clearAddOns,
    ],
  );

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
}

export function useQuoteSelection(): QuoteValue {
  const value = useContext(QuoteContext);
  if (!value) {
    throw new Error("useQuoteSelection must be used inside QuoteProvider");
  }
  return value;
}
