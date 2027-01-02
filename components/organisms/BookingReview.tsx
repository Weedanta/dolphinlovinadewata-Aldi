"use client";

import Image from "next/image";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { useCatalog } from "@/components/providers/CatalogProvider";
import type { Currency, Locale } from "@/content/types";
import {
  MEETING_MINUTES,
  addOnById,
  packageById,
  pickupById,
  pickupMinutes,
} from "@/lib/catalog/select";
import { pickText } from "@/lib/catalog/text";
import { formatClock, formatUnits } from "@/lib/currency";
import { formatDisplayDate, formatShortDate } from "@/lib/date";
import type { Dictionary } from "@/lib/i18n";
import { stayCheckInDate, type Selection } from "@/lib/pricing";
import { lineLabel } from "@/lib/quoteLabels";
import type { QuoteView } from "@/lib/quoteView";

type EditTarget = "date" | "package" | "pickup" | "addons";

/**
 * The last step: every answer on one screen, each with a way back to change
 * it, then the arithmetic. Nothing new is asked here. It exists so the reader
 * sends a message they have actually looked at, rather than one assembled out
 * of four screens they only saw one at a time.
 */
export function BookingReview({
  selection,
  view,
  dict,
  locale,
  currency,
  onEdit,
}: {
  selection: Selection;
  view: QuoteView;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
  onEdit: (target: EditTarget) => void;
}) {
  const catalog = useCatalog();
  const pkg = packageById(catalog, selection.packageId);
  const adults = selection.pax - selection.freeChildren;
  const b = dict.booking;

  const party =
    selection.freeChildren > 0
      ? `${adults} ${b.reviewAdults} + ${selection.freeChildren} ${b.reviewChildren} (${selection.pax} ${dict.common.people})`
      : `${adults} ${dict.common.people}`;

  const self = selection.pickupMode === "self";
  const area = !self && selection.pickupId ? pickupById(catalog, selection.pickupId) : null;
  const pickupName = self ? b.pickupSelfAnswer : (area?.name ?? b.notChosen);
  const pickupDetail = self
    ? `${b.reviewSelfTime} ${formatClock(MEETING_MINUTES)} ${b.timeZone}`
    : area?.onRequest
      ? dict.hero.onRequestShort
      : area
        ? `${b.reviewPickedUp} · ±${formatClock(pickupMinutes(area))} ${b.timeZone}`
      : undefined;

  const stay = selection.stay ? dict.stay.checkIn[selection.stay] : null;
  const stayDate = stayCheckInDate(selection);
  const addOnLines = view.lines.filter((line) => line.id.startsWith("addon:"));
  const chosenAddOns = selection.addOnIds
    .map((id) => addOnById(catalog, id))
    .filter((addOn) => addOn !== undefined);

  /*
    The quote only carries a transfer line when it costs something. Here the
    free transfer is printed as well, because an area the reader chose and
    then cannot find in the breakdown reads as an answer that was dropped.
  */
  const freePickupRow = area && area.surchargeIdr === 0 ? area : null;

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col gap-2.5">
        <ReviewRow
          icon="Calendar"
          label={b.reviewDate}
          value={selection.date ? formatDisplayDate(selection.date, locale) : b.notChosen}
          edit={b.reviewEdit}
          onEdit={() => onEdit("date")}
        />
        <ReviewRow
          icon="Sailboat"
          photo={pkg?.photoUrl ?? undefined}
          label={b.reviewPackage}
          value={pkg ? pickText(pkg.name, locale) : b.notChosen}
          detail={party}
          edit={b.reviewEdit}
          onEdit={() => onEdit("package")}
        />
        <ReviewRow
          icon="MapPin"
          label={b.reviewPickup}
          value={pickupName}
          detail={pickupDetail}
          edit={b.reviewEdit}
          onEdit={() => onEdit("pickup")}
        />
        <ReviewRow
          icon="ListChecks"
          label={b.reviewAddOns}
          edit={b.reviewEdit}
          onEdit={() => onEdit("addons")}
        >
          {chosenAddOns.length === 0 && !stay ? (
            <span className="text-[14.5px] text-ink-soft">{b.reviewNoAddOns}</span>
          ) : (
            <ul className="flex flex-col gap-1.5">
              {chosenAddOns.map((addOn) => {
                const units = addOnLines.find((line) => line.id === `addon:${addOn.id}`)?.units;
                return (
                  <ChosenExtra
                    key={addOn.id}
                    name={pickText(addOn.name, locale)}
                    detail={units && units > 1 ? `(${units} ${dict.common.people})` : undefined}
                  />
                );
              })}
              {stay ? (
                <ChosenExtra
                  name={dict.stay.addOnTitle}
                  detail={`(${stay.message}${stayDate ? `, ${formatShortDate(stayDate, locale)}` : ""})`}
                />
              ) : null}
            </ul>
          )}
        </ReviewRow>
      </ul>

      <div className="flex flex-col gap-3">
        <h3 className="font-display text-[1.1rem] leading-tight">{b.priceTitle}</h3>
        <ul className="flex flex-col gap-2 text-[14px]">
          {view.lines.map((line) => {
            const label = lineLabel(line.id, catalog, dict, locale);
            return (
              <PriceRow
                key={line.id}
                label={line.id.startsWith("package:") ? `${b.runningPackage} (${label})` : label}
                math={`${line.units} × ${formatUnits(line.displayUnit, currency)}`}
                total={formatUnits(line.displayTotal, currency)}
              />
            );
          })}
          {freePickupRow ? (
            <PriceRow
              label={`${b.runningPickup} (${freePickupRow.name})`}
              math={freePickupRow.onRequest ? dict.hero.onRequestShort : b.priceFree}
              total={formatUnits(0, currency)}
            />
          ) : null}
          {stay ? (
            <PriceRow
              label={dict.stay.addOnLine}
              math={dict.stay.addOnPendingDetail}
              total={dict.stay.addOnPending}
            />
          ) : null}
        </ul>

        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-soft)] bg-mist px-5 py-4">
          <span className="text-[16px] font-bold">{b.total}</span>
          <span className="font-display text-[1.6rem] leading-none tabular-nums">
            {formatUnits(view.displayTotal, currency)}
          </span>
        </div>
        {currency === "USD" ? <p className="text-xs text-ink-soft">{b.usdNote}</p> : null}
      </div>

      <div className="flex gap-3 rounded-[var(--radius-soft)] bg-mist p-4 text-[13px] leading-relaxed text-ink">
        <Glyph name="Info" size={18} className="mt-0.5 shrink-0 text-tide" />
        <ul className="flex list-disc flex-col gap-0.5 pl-4">
          {b.reviewNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
          {view.hasEstimates ? <li>{b.estimatedNote}</li> : null}
        </ul>
      </div>
    </div>
  );
}

function ReviewRow({
  icon,
  photo,
  label,
  value,
  detail,
  edit,
  onEdit,
  children,
}: {
  icon: GlyphName;
  photo?: string;
  label: string;
  value?: string;
  detail?: string;
  edit: string;
  onEdit: () => void;
  children?: React.ReactNode;
}) {
  return (
    <li className="flex items-center gap-4 rounded-[var(--radius-soft)] bg-foam-warm p-3 sm:p-4">
      {photo ? (
        <span className="relative aspect-4/3 w-20 shrink-0 overflow-hidden rounded-xl bg-abyss-soft sm:w-24">
          <Image src={photo} alt="" fill sizes="96px" className="object-cover" />
        </span>
      ) : (
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-tide"
        >
          <Glyph name={icon} size={20} />
        </span>
      )}

      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[12.5px] text-ink-soft">{label}</span>
        {value ? (
          <span className="text-[15px] font-semibold leading-snug">{value}</span>
        ) : null}
        {detail ? (
          <span className="text-[13px] leading-snug text-ink-soft">{detail}</span>
        ) : null}
        {children}
      </span>

      <button
        type="button"
        onClick={onEdit}
        className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full px-3 text-[13.5px] font-semibold text-tide transition-colors duration-300 hover:bg-white"
      >
        <Glyph name="Pencil" size={14} />
        {edit}
      </button>
    </li>
  );
}

function ChosenExtra({ name, detail }: { name: string; detail?: string }) {
  return (
    <li className="flex items-center gap-2 text-[14.5px] font-semibold">
      <span
        aria-hidden
        className="flex size-5 shrink-0 items-center justify-center rounded-full bg-tide text-white"
      >
        <Glyph name="Check" size={12} />
      </span>
      <span>
        {name}
        {detail ? <span className="font-normal text-ink-soft"> {detail}</span> : null}
      </span>
    </li>
  );
}

function PriceRow({ label, math, total }: { label: string; math: string; total: string }) {
  return (
    <li className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-0.5 sm:grid-cols-[1fr_auto_7rem]">
      <span className="text-ink">{label}</span>
      <span className="col-start-1 row-start-2 font-mono text-[12px] text-ink-soft sm:col-start-auto sm:row-start-auto">
        {math}
      </span>
      <span className="col-start-2 row-start-1 text-right tabular-nums sm:col-start-auto sm:row-start-auto">
        {total}
      </span>
    </li>
  );
}
