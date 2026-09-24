import type {
  Activity,
  AddOn,
  AddOnIcon,
  LocalizedText,
  PickupArea,
  PriceTier,
  TourPackage,
} from "@/content/types";
import { ACTIVITIES, ADD_ON_ICONS } from "@/content/types";
import type { Database, Json } from "@/lib/supabase/database.types";
import type { AddOnInput, PackageInput, PickupInput } from "./validate";

type Tables = Database["public"]["Tables"];
export type PackageRow = Tables["packages"]["Row"];
export type AddOnRow = Tables["add_ons"]["Row"];
export type PickupRow = Tables["pickup_areas"]["Row"];
export type PackageInsert = Tables["packages"]["Insert"];
export type AddOnInsert = Tables["add_ons"]["Insert"];
export type PickupInsert = Tables["pickup_areas"]["Insert"];

export const PHOTO_BUCKET = "package-photos";

export function photoUrlFor(path: string | null, baseUrl: string): string | null {
  return path ? `${baseUrl}/storage/v1/object/public/${PHOTO_BUCKET}/${path}` : null;
}

/** The reverse of photoUrlFor: the object name inside the bucket, which is what the admin form stores and deletes. */
export function photoPathFromUrl(url: string | null): string | null {
  if (!url) return null;
  const marker = `/${PHOTO_BUCKET}/`;
  const at = url.indexOf(marker);
  return at < 0 ? null : url.slice(at + marker.length);
}

/** The admin forms edit a photo by its name in the bucket, which the catalog carries as a URL. */
export function withPhotoPath<T extends { photoUrl: string | null }>(
  item: T,
): Omit<T, "photoUrl"> & { photoPath: string | null } {
  const { photoUrl, ...rest } = item;
  return { ...rest, photoPath: photoPathFromUrl(photoUrl) };
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function parseTiers(json: unknown): PriceTier[] | null {
  if (!Array.isArray(json)) return null;
  const tiers: PriceTier[] = [];
  for (const item of json) {
    if (!isObject(item)) return null;
    const { minPax, maxPax, pricePerPersonIdr } = item;
    if (typeof minPax !== "number" || typeof pricePerPersonIdr !== "number") return null;
    if (maxPax !== null && typeof maxPax !== "number") return null;
    tiers.push({ minPax, maxPax: maxPax as number | null, pricePerPersonIdr });
  }
  return tiers;
}

function parseTextList(json: unknown): LocalizedText[] | null {
  if (!Array.isArray(json)) return null;
  const out: LocalizedText[] = [];
  for (const item of json) {
    if (!isObject(item) || typeof item.id !== "string" || typeof item.en !== "string") return null;
    out.push({ id: item.id, en: item.en });
  }
  return out;
}

function parsePricing(json: unknown): AddOn["pricing"] | null {
  if (!isObject(json)) return null;
  if (json.kind === "tiered") {
    const tiers = parseTiers(json.tiers);
    return tiers ? { kind: "tiered", tiers } : null;
  }
  if ((json.kind === "flat" || json.kind === "perPerson") && typeof json.priceIdr === "number") {
    return { kind: json.kind, priceIdr: json.priceIdr };
  }
  return null;
}

const isActivity = (a: string): a is Activity => (ACTIVITIES as readonly string[]).includes(a);

/** A row that cannot be understood is dropped by the caller, not allowed to take the page down. */
export function mapPackageRow(row: PackageRow, baseUrl: string): TourPackage | null {
  const tiers = parseTiers(row.tiers);
  const includes = parseTextList(row.includes);
  const excludes = parseTextList(row.excludes);
  // A bad highlights list only costs the card its points, not the package.
  const highlights = parseTextList(row.highlights) ?? [];
  if (!tiers || !includes || !excludes) return null;
  return {
    id: row.id,
    boat: row.boat as TourPackage["boat"],
    durationMinutes: row.duration_minutes,
    durationMaxMinutes: Math.max(row.duration_max_minutes, row.duration_minutes),
    name: { id: row.name_id, en: row.name_en },
    blurb: { id: row.blurb_id, en: row.blurb_en },
    highlights,
    tiers,
    includes,
    excludes,
    activities: row.activities.filter(isActivity),
    photoUrl: photoUrlFor(row.photo_path, baseUrl),
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

const isAddOnIcon = (icon: string): icon is AddOnIcon =>
  (ADD_ON_ICONS as readonly string[]).includes(icon);

export function mapAddOnRow(row: AddOnRow, baseUrl: string): AddOn | null {
  const pricing = parsePricing(row.pricing);
  if (!pricing) return null;
  return {
    id: row.id,
    name: { id: row.name_id, en: row.name_en },
    blurb: { id: row.blurb_id, en: row.blurb_en },
    photoUrl: photoUrlFor(row.photo_path, baseUrl),
    icon: isAddOnIcon(row.icon) ? row.icon : "Star",
    pricing,
    estimated: row.estimated,
    boats: row.boats as AddOn["boats"],
    ...(row.covers_activity && isActivity(row.covers_activity)
      ? { coversActivity: row.covers_activity }
      : {}),
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

export function mapPickupRow(row: PickupRow, baseUrl: string): PickupArea {
  return {
    id: row.id,
    name: row.name,
    photoUrl: photoUrlFor(row.photo_path, baseUrl),
    leadMinutes: row.lead_minutes,
    surchargeIdr: row.surcharge_idr,
    estimated: row.estimated,
    onRequest: row.on_request,
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

const trimText = (t: LocalizedText): LocalizedText => ({ id: t.id.trim(), en: t.en.trim() });

export function packageToRow(input: PackageInput): PackageInsert {
  return {
    id: input.id,
    boat: input.boat,
    duration_minutes: input.durationMinutes,
    duration_max_minutes: input.durationMaxMinutes,
    name_id: input.name.id.trim(),
    name_en: input.name.en.trim(),
    blurb_id: input.blurb.id.trim(),
    blurb_en: input.blurb.en.trim(),
    highlights: input.highlights.map(trimText) as unknown as Json,
    activities: input.activities,
    includes: input.includes.map(trimText) as unknown as Json,
    excludes: input.excludes.map(trimText) as unknown as Json,
    tiers: input.tiers as unknown as Json,
    photo_path: input.photoPath,
    sort_order: input.sortOrder,
    is_active: input.isActive,
  };
}

export function addOnToRow(input: AddOnInput): AddOnInsert {
  return {
    id: input.id,
    name_id: input.name.id.trim(),
    name_en: input.name.en.trim(),
    blurb_id: input.blurb.id.trim(),
    blurb_en: input.blurb.en.trim(),
    photo_path: input.photoPath,
    icon: input.icon,
    pricing: input.pricing as unknown as Json,
    estimated: input.estimated,
    boats: input.boats,
    covers_activity: input.coversActivity ?? null,
    sort_order: input.sortOrder,
    is_active: input.isActive,
  };
}

export function pickupToRow(input: PickupInput): PickupInsert {
  return {
    id: input.id,
    name: input.name.trim(),
    photo_path: input.photoPath,
    lead_minutes: input.leadMinutes,
    surcharge_idr: input.surchargeIdr,
    estimated: input.estimated,
    on_request: input.onRequest,
    sort_order: input.sortOrder,
    is_active: input.isActive,
  };
}
