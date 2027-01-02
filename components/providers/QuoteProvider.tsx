"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { packageById } from "@/lib/catalog/select";
import { getTomorrowString } from "@/lib/date";
import type { PickupMode, Selection, StayCheckIn } from "@/lib/pricing";

type QuoteValue = {
  selection: Selection;
  setDate: (date: string | null) => void;
  setPackage: (packageId: string) => void;
  setPickup: (pickupId: string | null) => void;
  setPickupMode: (mode: PickupMode) => void;
  setPax: (pax: number) => void;
  setFreeChildren: (count: number) => void;
  /** Sets both halves of the party at once, keeping pax and children in step. */
  setParty: (adults: number, children: number) => void;
  toggleAddOn: (addOnId: string) => void;
  setAddOnUnits: (addOnId: string, units: number) => void;
  setStay: (checkIn: StayCheckIn | null) => void;
  clearAddOns: () => void;
};

const emptySelection: Selection = {
  date: null,
  // Filled in from the catalog by QuoteProvider, which knows what is on sale.
  packageId: "",
  pax: 1,
  freeChildren: 0,
  addOnIds: [],
  addOnUnits: {},
  stay: null,
  pickupId: null,
  pickupMode: "pickup",
};

const QuoteContext = createContext<QuoteValue | null>(null);

/** Holds what the traveller has picked so far, shared by the hero and the booking page. */
export function QuoteProvider({
  defaultPackageId,
  children,
}: {
  /** The package the flow opens on, chosen from the catalog by the layout. */
  defaultPackageId: string;
  children: React.ReactNode;
}) {
  const catalog = useCatalog();
  const [selection, setSelection] = useState<Selection>({
    ...emptySelection,
    packageId: defaultPackageId,
  });

  /*
    The trip leaves at sunrise, so tomorrow is the answer almost everybody
    wants and the flow opens on it rather than on an empty field.

    It is filled in on mount, not while rendering. Tomorrow is counted from the
    day in Lovina, but this provider also wraps prerendered pages, whose HTML
    can be days old, so a `typeof window` branch in the state initialiser --
    which is what this was -- hands the server one date and the client another,
    and React tears the whole tree down when the two disagree.
    That is not a cosmetic warning: the booking flow renders a tick on the date
    step once it is answered and a number before, so the mismatch swapped an
    element for a text node, hydration gave up, and every button on the page
    stopped responding. A mount effect is a frame later and always agrees.
  */
  useEffect(() => {
    // Seeding state from the live clock is the whole point of this effect,
    // and it runs once. The rule is guarding against render loops, which the
    // empty dependency list and the identity return above both rule out.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelection((prev) =>
      prev.date ? prev : { ...prev, date: getTomorrowString() },
    );
  }, []);

  /*
    The operator can hide or delete a package while a visitor still has it
    picked, and the catalog reaches this provider from the server, so a stale
    tab can hold an id the catalog no longer lists. It is moved to the default
    rather than left to price a trip that is not for sale.
  */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelection((prev) =>
      packageById(catalog, prev.packageId)
        ? prev
        : { ...prev, packageId: defaultPackageId, addOnIds: [] },
    );
  }, [catalog, defaultPackageId]);

  const setDate = useCallback((date: string | null) => {
    setSelection((prev) => ({ ...prev, date }));
  }, []);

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
    setSelection((prev) => {
      const isSelected = prev.addOnIds.includes(addOnId);
      const nextAddOnIds = isSelected
        ? prev.addOnIds.filter((id) => id !== addOnId)
        : [...prev.addOnIds, addOnId];
      const nextUnits = { ...prev.addOnUnits };
      if (isSelected) {
        delete nextUnits[addOnId];
      }
      return {
        ...prev,
        addOnIds: nextAddOnIds,
        addOnUnits: nextUnits,
      };
    });
  }, []);

  const setAddOnUnits = useCallback((addOnId: string, units: number) => {
    setSelection((prev) => ({
      ...prev,
      addOnUnits: {
        ...prev.addOnUnits,
        [addOnId]: Math.max(1, units),
      },
    }));
  }, []);

  // Not tied to a boat, so unlike the add-ons it survives a change of package.
  const setStay = useCallback((stay: StayCheckIn | null) => {
    setSelection((prev) => ({ ...prev, stay }));
  }, []);

  const clearAddOns = useCallback(() => {
    setSelection((prev) => ({ ...prev, addOnIds: [], addOnUnits: {}, stay: null }));
  }, []);

  const value = useMemo(
    () => ({
      selection,
      setDate,
      setPackage,
      setPickup,
      setPickupMode,
      setPax,
      setFreeChildren,
      setParty,
      toggleAddOn,
      setAddOnUnits,
      setStay,
      clearAddOns,
    }),
    [
      selection,
      setDate,
      setPackage,
      setPickup,
      setPickupMode,
      setPax,
      setFreeChildren,
      setParty,
      toggleAddOn,
      setAddOnUnits,
      setStay,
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
