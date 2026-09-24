import {
  ACTIVITIES,
  ADD_ON_ICONS,
  type AddOn,
  type BoatType,
  type LocalizedText,
  type PickupArea,
  type PriceTier,
  type TourPackage,
} from "@/content/types";

export type FieldErrors = Record<string, string>;
export type Validation<T> = { ok: true; value: T } | { ok: false; errors: FieldErrors };

export type PackageInput = Omit<TourPackage, "photoUrl"> & { photoPath: string | null };
export type AddOnInput = Omit<AddOn, "photoUrl"> & { photoPath: string | null };
export type PickupInput = Omit<PickupArea, "photoUrl"> & { photoPath: string | null };

const BOATS: readonly BoatType[] = ["sharing", "private"];
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const isSlug = (id: string) => id.length > 0 && id.length <= 60 && SLUG.test(id);

/** "new" is what the admin's create URL looks like, so it cannot also be the id of a real row. */
const RESERVED_IDS = new Set(["new"]);

/** The message for an unusable id, or null when it is fine. */
export function idError(id: string): string | null {
  if (!isSlug(id)) return "ID hanya huruf kecil, angka, dan tanda hubung (maks. 60).";
  if (RESERVED_IDS.has(id)) return `ID "${id}" tidak boleh dipakai.`;
  return null;
}

/** A readable id from a name: "Snorkeling at the Reef!" becomes "snorkeling-at-the-reef". */
export const slugify = (text: string): string =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 60)
    .replace(/-+$/, "");
const isInt = (n: unknown): n is number => typeof n === "number" && Number.isInteger(n);
const blank = (s: string) => s.trim().length === 0;

/**
 * The bands a guest is priced from. Every party size must land in exactly one
 * band, so the first starts at one person, each begins one above the last one
 * ended, and the final band has no ceiling. Returns the first problem in
 * Indonesian, or null when the ladder is sound.
 */
export function validateTiers(tiers: PriceTier[]): string | null {
  if (tiers.length === 0) return "Tambahkan minimal satu rentang harga.";
  if (tiers[0].minPax !== 1) return "Rentang pertama harus mulai dari 1 orang.";

  for (let i = 0; i < tiers.length; i += 1) {
    const tier = tiers[i];
    const row = `Rentang ${i + 1}`;
    if (!isInt(tier.minPax) || tier.minPax < 1) return `${row}: jumlah minimal tidak valid.`;
    if (!isInt(tier.pricePerPersonIdr) || tier.pricePerPersonIdr <= 0) {
      return `${row}: harga harus bilangan bulat lebih dari 0.`;
    }
    const last = i === tiers.length - 1;
    if (tier.maxPax === null) {
      if (!last) return `${row}: hanya rentang terakhir yang boleh tanpa batas atas.`;
      continue;
    }
    if (!isInt(tier.maxPax) || tier.maxPax < tier.minPax) {
      return `${row}: batas atas tidak boleh di bawah batas bawah.`;
    }
    if (last) return "Rentang terakhir harus tanpa batas atas, supaya semua jumlah orang punya harga.";
    if (tiers[i + 1].minPax !== tier.maxPax + 1) {
      return `Rentang ${i + 2} harus mulai tepat setelah rentang ${i + 1} berakhir (${tier.maxPax + 1}).`;
    }
  }
  return null;
}

function checkText(errors: FieldErrors, path: string, text: LocalizedText, label: string) {
  if (blank(text.id)) errors[`${path}.id`] = `${label} (ID) wajib diisi.`;
  if (blank(text.en)) errors[`${path}.en`] = `${label} (EN) wajib diisi.`;
}

function checkList(errors: FieldErrors, path: string, list: LocalizedText[], label: string) {
  list.forEach((item, i) => checkText(errors, `${path}.${i}`, item, label));
}

const result = <T>(value: T, errors: FieldErrors): Validation<T> =>
  Object.keys(errors).length === 0 ? { ok: true, value } : { ok: false, errors };

export function validatePackage(input: PackageInput): Validation<PackageInput> {
  const errors: FieldErrors = {};
  const idProblem = idError(input.id);
  if (idProblem) errors.id = idProblem;
  if (!BOATS.includes(input.boat)) errors.boat = "Jenis kapal tidak dikenal.";
  if (!isInt(input.durationMinutes) || input.durationMinutes < 15 || input.durationMinutes > 600) {
    errors.durationMinutes = "Durasi 15 sampai 600 menit.";
  }
  if (
    !isInt(input.durationMaxMinutes) ||
    input.durationMaxMinutes < input.durationMinutes ||
    input.durationMaxMinutes > 600
  ) {
    errors.durationMaxMinutes = "Durasi terlama tidak boleh di bawah durasi tersingkat (maks. 600).";
  }
  checkText(errors, "name", input.name, "Nama");
  checkText(errors, "blurb", input.blurb, "Deskripsi");
  checkList(errors, "highlights", input.highlights, "Poin");
  if (input.highlights.length > 4) errors.highlights = "Maksimal 4 poin di kartu.";
  checkList(errors, "includes", input.includes, "Baris");
  checkList(errors, "excludes", input.excludes, "Baris");

  const tierError = validateTiers(input.tiers);
  if (tierError) errors.tiers = tierError;

  const known = input.activities.every((a) => (ACTIVITIES as readonly string[]).includes(a));
  if (!known || new Set(input.activities).size !== input.activities.length) {
    errors.activities = "Aktivitas tidak valid atau ganda.";
  }
  if (!isInt(input.sortOrder)) errors.sortOrder = "Urutan harus bilangan bulat.";
  return result(input, errors);
}

export function validateAddOn(input: AddOnInput): Validation<AddOnInput> {
  const errors: FieldErrors = {};
  const idProblem = idError(input.id);
  if (idProblem) errors.id = idProblem;
  checkText(errors, "name", input.name, "Nama");
  checkText(errors, "blurb", input.blurb, "Deskripsi");

  if (input.pricing.kind === "tiered") {
    const tierError = validateTiers(input.pricing.tiers);
    if (tierError) errors["pricing.tiers"] = tierError;
  } else if (!isInt(input.pricing.priceIdr) || input.pricing.priceIdr <= 0) {
    errors["pricing.priceIdr"] = "Harga harus bilangan bulat lebih dari 0.";
  }

  if (input.boats.length === 0 || !input.boats.every((b) => BOATS.includes(b))) {
    errors.boats = "Pilih minimal satu jenis kapal.";
  }
  if (!(ADD_ON_ICONS as readonly string[]).includes(input.icon)) errors.icon = "Ikon tidak dikenal.";
  if (input.coversActivity && !(ACTIVITIES as readonly string[]).includes(input.coversActivity)) {
    errors.coversActivity = "Aktivitas tidak dikenal.";
  }
  if (!isInt(input.sortOrder)) errors.sortOrder = "Urutan harus bilangan bulat.";
  return result(input, errors);
}

export function validatePickup(input: PickupInput): Validation<PickupInput> {
  const errors: FieldErrors = {};
  const idProblem = idError(input.id);
  if (idProblem) errors.id = idProblem;
  if (blank(input.name)) errors.name = "Nama wajib diisi.";
  if (!isInt(input.leadMinutes) || input.leadMinutes < 0 || input.leadMinutes > 600) {
    errors.leadMinutes = "Waktu jemput 0 sampai 600 menit sebelum kumpul.";
  }
  if (!isInt(input.surchargeIdr) || input.surchargeIdr < 0) {
    errors.surchargeIdr = "Biaya tambahan tidak boleh negatif.";
  }
  if (!isInt(input.sortOrder)) errors.sortOrder = "Urutan harus bilangan bulat.";
  return result(input, errors);
}
