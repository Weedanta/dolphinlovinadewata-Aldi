"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { updateTag } from "next/cache";
import { PHOTO_BUCKET, addOnToRow, packageToRow, pickupToRow } from "@/lib/catalog/mappers";
import {
  validateAddOn,
  validatePackage,
  validatePickup,
  type AddOnInput,
  type FieldErrors,
  type PackageInput,
  type PickupInput,
} from "@/lib/catalog/validate";
import type { Database } from "@/lib/supabase/database.types";
import { CATALOG_TAG } from "@/lib/supabase/public";
import { requireAdmin } from "@/lib/supabase/server";

/*
  Every function here starts with requireAdmin() and ends, on success, with
  updateTag(CATALOG_TAG). The first is the gate: the write then runs as the
  signed-in admin, so Row Level Security says yes or no as well. The second is
  what makes a saved price reach the public site at once instead of an hour
  later, when the cached catalog would otherwise expire on its own.

  The client's input is never trusted. It was validated in the form for the
  operator's benefit, and it is validated again here because anyone can call a
  Server Action with any argument.
*/

export type SaveResult =
  | { ok: true }
  | { ok: false; errors: FieldErrors; message?: string };

export type CatalogTable = "packages" | "add_ons" | "pickup_areas";

type Db = SupabaseClient<Database>;

const LAST_ACTIVE = "Minimal satu paket harus aktif.";
const TABLES: readonly CatalogTable[] = ["packages", "add_ons", "pickup_areas"];
/** A storage object name the uploader could have produced: no slashes, no dots-only. */
const SAFE_PATH = /^[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/;

const fail = (message: string, errors: FieldErrors = {}): SaveResult => ({
  ok: false,
  errors,
  message,
});

function dbFail(error: { code?: string; message: string }, duplicateField?: string): SaveResult {
  if (error.code === "23505" && duplicateField) {
    return fail("ID sudah dipakai.", { [duplicateField]: "ID sudah dipakai." });
  }
  return fail(`Gagal menyimpan: ${error.message}`);
}

const thrown = (error: unknown): SaveResult =>
  fail(`Gagal menyimpan: ${error instanceof Error ? error.message : "kesalahan tak dikenal"}`);

/** Every successful write ends here: the public site's cached catalog is expired. */
function published(): SaveResult {
  updateTag(CATALOG_TAG);
  return { ok: true };
}

async function isPackageActive(supabase: Db, id: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("packages")
    .select("is_active")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return Boolean(data?.is_active);
}

/** How many active packages would remain if this one were hidden or removed. */
async function otherActivePackages(supabase: Db, exceptId: string): Promise<number> {
  const { count, error } = await supabase
    .from("packages")
    .select("id", { count: "exact", head: true })
    .eq("is_active", true)
    .neq("id", exceptId);
  if (error) throw new Error(error.message);
  return count ?? 0;
}

const badPhoto = (path: string | null): SaveResult | null =>
  path !== null && !SAFE_PATH.test(path)
    ? { ok: false, errors: { photoPath: "Nama file foto tidak valid." } }
    : null;

async function removePhoto(supabase: Db, path: string | null) {
  if (!path || !SAFE_PATH.test(path)) return;
  const { error } = await supabase.storage.from(PHOTO_BUCKET).remove([path]);
  // The row is already saved, so a photo that cannot be removed is only clutter.
  if (error) console.warn("[admin] could not remove a photo:", error.message);
}

/* ── Packages ─────────────────────────────────────────────────────────────── */

export async function savePackage(
  input: PackageInput,
  isNew: boolean,
  previousPhotoPath: string | null,
): Promise<SaveResult> {
  const { supabase } = await requireAdmin();

  const checked = validatePackage(input);
  if (!checked.ok) return { ok: false, errors: checked.errors };
  const photoProblem = badPhoto(input.photoPath);
  if (photoProblem) return photoProblem;

  try {
    if (!input.isActive && (await otherActivePackages(supabase, input.id)) === 0) {
      return fail(LAST_ACTIVE, { isActive: LAST_ACTIVE });
    }

    const row = packageToRow(input);
    if (isNew) {
      const { error } = await supabase.from("packages").insert(row);
      if (error) return dbFail(error, "id");
    } else {
      const { id, ...changes } = row;
      const { error, count } = await supabase
        .from("packages")
        .update(changes, { count: "exact" })
        .eq("id", id);
      if (error) return dbFail(error);
      if (!count) return fail("Paket tidak ditemukan, atau akun ini tidak boleh mengubahnya.");
    }
  } catch (error) {
    return thrown(error);
  }

  if (previousPhotoPath && previousPhotoPath !== input.photoPath) {
    await removePhoto(supabase, previousPhotoPath);
  }
  return published();
}

export async function deletePackage(id: string): Promise<SaveResult> {
  const { supabase } = await requireAdmin();

  try {
    if ((await isPackageActive(supabase, id)) && (await otherActivePackages(supabase, id)) === 0) {
      return fail(LAST_ACTIVE, { isActive: LAST_ACTIVE });
    }

    const { data: existing } = await supabase
      .from("packages")
      .select("photo_path")
      .eq("id", id)
      .maybeSingle();

    const { error, count } = await supabase
      .from("packages")
      .delete({ count: "exact" })
      .eq("id", id);
    if (error) return dbFail(error);
    if (!count) return fail("Paket tidak ditemukan, atau akun ini tidak boleh menghapusnya.");

    await removePhoto(supabase, existing?.photo_path ?? null);
  } catch (error) {
    return thrown(error);
  }
  return published();
}

/* ── Add-ons ──────────────────────────────────────────────────────────────── */

export async function saveAddOn(
  input: AddOnInput,
  isNew: boolean,
  previousPhotoPath: string | null,
): Promise<SaveResult> {
  const { supabase } = await requireAdmin();

  const checked = validateAddOn(input);
  if (!checked.ok) return { ok: false, errors: checked.errors };
  const photoProblem = badPhoto(input.photoPath);
  if (photoProblem) return photoProblem;

  try {
    const row = addOnToRow(input);
    if (isNew) {
      const { error } = await supabase.from("add_ons").insert(row);
      if (error) return dbFail(error, "id");
    } else {
      const { id, ...changes } = row;
      const { error, count } = await supabase
        .from("add_ons")
        .update(changes, { count: "exact" })
        .eq("id", id);
      if (error) return dbFail(error);
      if (!count) return fail("Add-on tidak ditemukan, atau akun ini tidak boleh mengubahnya.");
    }
  } catch (error) {
    return thrown(error);
  }

  if (previousPhotoPath && previousPhotoPath !== input.photoPath) {
    await removePhoto(supabase, previousPhotoPath);
  }
  return published();
}

export async function deleteAddOn(id: string): Promise<SaveResult> {
  const { supabase } = await requireAdmin();
  try {
    const { data: existing } = await supabase
      .from("add_ons")
      .select("photo_path")
      .eq("id", id)
      .maybeSingle();

    const { error, count } = await supabase
      .from("add_ons")
      .delete({ count: "exact" })
      .eq("id", id);
    if (error) return dbFail(error);
    if (!count) return fail("Add-on tidak ditemukan, atau akun ini tidak boleh menghapusnya.");

    await removePhoto(supabase, existing?.photo_path ?? null);
  } catch (error) {
    return thrown(error);
  }
  return published();
}

/* ── Pickup areas ─────────────────────────────────────────────────────────── */

export async function savePickup(
  input: PickupInput,
  isNew: boolean,
  previousPhotoPath: string | null,
): Promise<SaveResult> {
  const { supabase } = await requireAdmin();

  const checked = validatePickup(input);
  if (!checked.ok) return { ok: false, errors: checked.errors };
  const photoProblem = badPhoto(input.photoPath);
  if (photoProblem) return photoProblem;

  try {
    const row = pickupToRow(input);
    if (isNew) {
      const { error } = await supabase.from("pickup_areas").insert(row);
      if (error) return dbFail(error, "id");
    } else {
      const { id, ...changes } = row;
      const { error, count } = await supabase
        .from("pickup_areas")
        .update(changes, { count: "exact" })
        .eq("id", id);
      if (error) return dbFail(error);
      if (!count) return fail("Area tidak ditemukan, atau akun ini tidak boleh mengubahnya.");
    }
  } catch (error) {
    return thrown(error);
  }

  if (previousPhotoPath && previousPhotoPath !== input.photoPath) {
    await removePhoto(supabase, previousPhotoPath);
  }
  return published();
}

export async function deletePickup(id: string): Promise<SaveResult> {
  const { supabase } = await requireAdmin();
  try {
    const { data: existing } = await supabase
      .from("pickup_areas")
      .select("photo_path")
      .eq("id", id)
      .maybeSingle();

    const { error, count } = await supabase
      .from("pickup_areas")
      .delete({ count: "exact" })
      .eq("id", id);
    if (error) return dbFail(error);
    if (!count) return fail("Area tidak ditemukan, atau akun ini tidak boleh menghapusnya.");

    await removePhoto(supabase, existing?.photo_path ?? null);
  } catch (error) {
    return thrown(error);
  }
  return published();
}

/* ── Shared by the list on the panel home ─────────────────────────────────── */

export async function setActive(
  table: CatalogTable,
  id: string,
  active: boolean,
): Promise<SaveResult> {
  const { supabase } = await requireAdmin();
  if (!TABLES.includes(table)) return fail("Tabel tidak dikenal.");

  try {
    if (
      table === "packages" &&
      !active &&
      (await isPackageActive(supabase, id)) &&
      (await otherActivePackages(supabase, id)) === 0
    ) {
      return fail(LAST_ACTIVE, { isActive: LAST_ACTIVE });
    }

    // The three tables share the columns touched here, so one typed table name
    // stands in for the union that the query builder cannot express.
    const { error, count } = await supabase
      .from(table as "packages")
      .update({ is_active: active }, { count: "exact" })
      .eq("id", id);
    if (error) return dbFail(error);
    if (!count) return fail("Data tidak ditemukan, atau akun ini tidak boleh mengubahnya.");
  } catch (error) {
    return thrown(error);
  }
  return published();
}

/**
 * Swaps a row with its neighbour. Positions are renumbered by tens first, so
 * two rows that ended up sharing a position (or a table that was seeded by
 * hand) still swap cleanly instead of appearing to do nothing.
 */
export async function moveItem(
  table: CatalogTable,
  id: string,
  direction: "up" | "down",
): Promise<SaveResult> {
  const { supabase } = await requireAdmin();
  if (!TABLES.includes(table)) return fail("Tabel tidak dikenal.");

  try {
    const { data, error } = await supabase
      .from(table as "packages")
      .select("id, sort_order")
      .order("sort_order")
      .order("id");
    if (error) return dbFail(error);

    const rows = data ?? [];
    const at = rows.findIndex((row) => row.id === id);
    const to = direction === "up" ? at - 1 : at + 1;
    if (at < 0 || to < 0 || to >= rows.length) return { ok: true };

    const order = rows.map((row, index) => ({
      id: row.id,
      next: (index + 1) * 10,
      was: row.sort_order,
    }));
    [order[at].next, order[to].next] = [order[to].next, order[at].next];

    const results = await Promise.all(
      order
        .filter((entry) => entry.next !== entry.was)
        .map((entry) =>
          supabase
            .from(table as "packages")
            .update({ sort_order: entry.next })
            .eq("id", entry.id),
        ),
    );
    const failed = results.find((result) => result.error);
    if (failed?.error) return dbFail(failed.error);
  } catch (error) {
    return thrown(error);
  }
  return published();
}
