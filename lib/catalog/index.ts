import { cache } from "react";
import type { Catalog } from "@/content/types";
import { createPublicClient } from "@/lib/supabase/public";
import { mapAddOnRow, mapPackageRow, mapPickupRow } from "./mappers";
import { seedCatalog } from "./seed";
import { bySort } from "./select";

async function load(): Promise<Catalog> {
  const supabase = createPublicClient();
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const [packages, addOns, pickups] = await Promise.all([
    supabase.from("packages").select("*"),
    supabase.from("add_ons").select("*"),
    supabase.from("pickup_areas").select("*"),
  ]);
  const failed = packages.error ?? addOns.error ?? pickups.error;
  if (failed) throw new Error(failed.message);

  return {
    packages: (packages.data ?? []).flatMap((r) => mapPackageRow(r, baseUrl) ?? []).sort(bySort),
    addOns: (addOns.data ?? []).flatMap((r) => mapAddOnRow(r, baseUrl) ?? []).sort(bySort),
    pickups: (pickups.data ?? []).map((r) => mapPickupRow(r, baseUrl)).sort(bySort),
  };
}

/**
 * The catalog the public site is built from. Cached and tagged, so it is read
 * from Supabase once and again only after an admin saves. Row Level Security
 * already limits the anon key to active rows, so nothing is filtered here.
 *
 * If the read fails and nothing is cached, the static seed stands in with a
 * loud warning, the same way lib/rates.ts falls back to site.usdRate: a
 * booking site must not go dark because a database is asleep.
 */
export const getCatalog = cache(async (): Promise<Catalog> => {
  try {
    return await load();
  } catch (error) {
    console.warn("[catalog] Supabase read failed, serving the static seed:", error);
    return seedCatalog;
  }
});
