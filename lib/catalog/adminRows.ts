import type { TableRow } from "@/components/admin/CatalogTable";
import type { AddOn, PickupArea, TourPackage } from "@/content/types";
import { formatClock, formatDuration, formatMoney } from "@/lib/currency";
import { isFlatRate, lowestRate } from "@/lib/pricing";
import { pickupMinutes } from "./select";

/* How each kind of catalog row reads in the admin lists. */

const rupiah = (amount: number) => formatMoney(amount, "IDR");

export function packageRow(pkg: TourPackage): TableRow {
  const from = rupiah(lowestRate(pkg.tiers));
  const price = isFlatRate(pkg.tiers) ? `${from} per orang` : `mulai ${from} per orang`;
  return {
    id: pkg.id,
    title: pkg.name.id,
    subtitle: `${pkg.boat === "sharing" ? "Open trip" : "Kapal pribadi"} · ${formatDuration(pkg.durationMinutes, "id", pkg.durationMaxMinutes)} · ${price}`,
    isActive: pkg.isActive,
    photoUrl: pkg.photoUrl,
    icon: "Sailboat",
  };
}

export function addOnRow(addOn: AddOn): TableRow {
  const { pricing } = addOn;
  const price =
    pricing.kind === "flat"
      ? `${rupiah(pricing.priceIdr)} per rombongan`
      : pricing.kind === "perPerson"
        ? `${rupiah(pricing.priceIdr)} per orang`
        : `mulai ${rupiah(lowestRate(pricing.tiers))} per orang`;
  return {
    id: addOn.id,
    title: addOn.name.id,
    subtitle: price,
    isActive: addOn.isActive,
    photoUrl: addOn.photoUrl,
    icon: addOn.icon,
  };
}

export function pickupRow(area: PickupArea): TableRow {
  const fee = area.surchargeIdr > 0 ? `${rupiah(area.surchargeIdr)} per rombongan` : "gratis";
  return {
    id: area.id,
    title: area.name,
    subtitle: area.onRequest
      ? "Jam & biaya dikonfirmasi via WhatsApp"
      : `Dijemput pukul ${formatClock(pickupMinutes(area))} · ${fee}`,
    isActive: area.isActive,
    photoUrl: area.photoUrl,
    icon: "MapPin",
  };
}
