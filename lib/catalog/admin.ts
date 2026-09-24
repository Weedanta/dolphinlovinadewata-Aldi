import type { SupabaseClient } from "@supabase/supabase-js";
import type { Catalog } from "@/content/types";
import type { Database } from "@/lib/supabase/database.types";
import { mapAddOnRow, mapPackageRow, mapPickupRow } from "./mappers";
import { bySort } from "./select";

/**
 * The whole catalog as the admin sees it: hidden rows included.
 *
 * It takes the signed-in admin's client, not the public one. Row Level Security
 * lets an admin read inactive rows and nobody else, so passing a different
 * client would quietly return only what the public sees. It is also never
 * cached: an operator who has just saved must see exactly what is stored.
 */
export async function getAdminCatalog(supabase: SupabaseClient<Database>): Promise<Catalog> {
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
