"use client";

import { createContext, useContext } from "react";
import type { Catalog } from "@/content/types";

const CatalogContext = createContext<Catalog | null>(null);

/** Hands the server-read catalog to the client components that price a trip. */
export function CatalogProvider({
  catalog,
  children,
}: {
  catalog: Catalog;
  children: React.ReactNode;
}) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): Catalog {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("useCatalog must be used inside CatalogProvider");
  return value;
}
