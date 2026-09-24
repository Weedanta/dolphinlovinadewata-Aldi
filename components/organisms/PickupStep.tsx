"use client";

import Image from "next/image";
import { Fragment } from "react";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { FieldError } from "@/components/molecules/FieldError";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useQuoteSelection } from "@/components/providers/QuoteProvider";
import { DEPARTURE_MINUTES } from "@/content/itinerary";
import { site } from "@/content/site";
import { MEETING_MINUTES, pickupById, pickupMinutes } from "@/lib/catalog/select";
import { formatClock } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import type { PickupMode } from "@/lib/pricing";

/**
 * The pickup question on the booking page.
 *
 * The home page has its own, lighter version (`PickupPicker`), which is only a
 * way of looking up a wake-up time. This one is a real answer with a charge
 * attached, so it asks whether we collect you at all, shows the chosen area as
 * a card, and lays the morning out as three times you can read left to right.
 */
export function PickupStep({
  dict,
  fieldId,
  error,
}: {
  dict: Dictionary;
  /** Fixed by the builder, which moves focus here when the step is blocked. */
  fieldId: string;
  /** Set once the reader has tried to move on with no area chosen. */
  error?: string;
}) {
  const errorId = `${fieldId}-error`;
  const { currency } = usePreferences();
  const catalog = useCatalog();
  const { selection, setPickup, setPickupMode } = useQuoteSelection();

  const self = selection.pickupMode === "self";
  const area = selection.pickupId ? pickupById(catalog, selection.pickupId) : null;
  const pickupAt = area && !area.onRequest ? pickupMinutes(area) : null;

  // The pickup tile only exists once there is somewhere to pick up from, and
  // it is the one tile tinted, because it is the one time that moves.
  const moments: Moment[] = [
    ...(!self && pickupAt !== null
      ? [
          {
            id: "pickup",
            icon: "Car" as const,
            time: `±${formatClock(pickupAt)}`,
            label: dict.booking.travelPickup,
            lead: true,
          },
        ]
      : []),
    {
      id: "meeting",
      icon: "Users",
      time: formatClock(MEETING_MINUTES),
      label: dict.booking.travelMeeting,
    },
    {
      id: "departure",
      icon: "Ship",
      time: `±${formatClock(DEPARTURE_MINUTES)}`,
      label: dict.booking.travelDeparture,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <SegmentedToggle<PickupMode>
        label={dict.booking.pickupModeQuestion}
        value={selection.pickupMode}
        onChange={setPickupMode}
        options={[
          { value: "pickup", label: dict.booking.pickupModePickup, icon: "Car" },
          { value: "self", label: dict.booking.pickupModeSelf, icon: "MapPin" },
        ]}
      />

      {self ? (
        <p className="flex gap-3 rounded-[var(--radius-soft)] bg-mist p-4 text-[14px] leading-relaxed text-ink">
          <Glyph name="MapPin" size={18} className="mt-0.5 shrink-0 text-tide" />
          <span>{dict.booking.pickupSelfNote}</span>
        </p>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <label htmlFor={fieldId} className="text-[15px] font-semibold">
              {dict.hero.pickupLabel}
            </label>
            <div className="relative">
              <select
                id={fieldId}
                value={selection.pickupId ?? ""}
                onChange={(event) => setPickup(event.target.value || null)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={cn(
                  `min-h-13 w-full cursor-pointer appearance-none rounded-xl border-2 bg-white px-4
                  pr-12 text-[15px] font-medium text-ink transition-colors duration-300
                  hover:border-tide focus:border-tide`,
                  error ? "border-ink" : area ? "border-tide" : "border-line",
                )}
              >
                <option value="">{dict.hero.pickupPlaceholder}</option>
                {catalog.pickups.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
              <Glyph
                name="ChevronDown"
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-tide"
              />
            </div>
            {error ? <FieldError id={errorId}>{error}</FieldError> : null}
          </div>

          {area ? (
            <div className="flex flex-col gap-3 rounded-[var(--radius-soft)] bg-mist p-3.5 sm:p-4">
              <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
                <span className="relative aspect-4/3 w-20 shrink-0 overflow-hidden rounded-xl bg-abyss-soft sm:w-28">
                  {area.photoUrl ? (
                    <Image
                      key={area.id}
                      src={area.photoUrl}
                      alt={area.name}
                      fill
                      sizes="(min-width: 640px) 112px, 80px"
                      className="object-cover"
                    />
                  ) : (
                    <span aria-hidden className="absolute inset-0 flex items-center justify-center text-shallow">
                      <Glyph name="Hotel" size={24} />
                    </span>
                  )}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-display text-[1.1rem] font-bold leading-tight text-ink sm:text-[1.15rem]">
                    {area.name}
                  </span>
                  <span className="text-[13px] leading-relaxed text-ink-soft sm:text-[13.5px]">
                    {pickupAt === null
                      ? dict.hero.pickupOnRequest
                      : fill(dict.booking.pickupAreaNote, {
                          time: `±${formatClock(pickupAt)}`,
                          area: area.name,
                        })}
                  </span>
                </div>
              </div>

              {area.onRequest ? (
                <div className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-[12.5px] font-semibold text-tide shadow-xs">
                  <Glyph name="MessageCircle" size={14} className="shrink-0" />
                  <span>{dict.hero.onRequestShort}</span>
                </div>
              ) : area.surchargeIdr > 0 ? (
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-white px-3.5 py-2 text-[12.5px] font-semibold text-ink shadow-xs">
                  <span className="font-normal text-ink-soft">{dict.hero.surcharge}</span>
                  <span className="inline-flex items-baseline gap-1 whitespace-nowrap text-ink">
                    <span>±</span>
                    <Price amountIdr={area.surchargeIdr} currency={currency} size="sm" />
                    <span className="font-normal text-ink-soft">{dict.hero.surchargeUnit}</span>
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-[12.5px] font-semibold text-tide-deep shadow-xs">
                  <Glyph name="Check" size={14} className="shrink-0" />
                  <span>{dict.booking.pickupFreeChip}</span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-ink-soft">{dict.hero.pickupIdle}</p>
          )}
        </>
      )}

      <div className="flex flex-col gap-3">
        <h3 className="font-display text-[1.1rem] leading-tight">
          {dict.booking.travelTitle}
        </h3>
        {/*
          Across on a wide column and down on a phone, with the arrow turned
          to match. The arrows are decoration over an ordered list.
        */}
        <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          {moments.map((moment, index) => (
            <Fragment key={moment.id}>
              {index > 0 ? (
                <li aria-hidden className="flex justify-center text-ink-soft">
                  <Glyph name="ArrowRight" size={16} className="rotate-90 sm:rotate-0" />
                </li>
              ) : null}
              <li
                className={cn(
                  "flex flex-1 basis-0 items-center gap-3 rounded-[var(--radius-soft)] p-3",
                  moment.lead ? "bg-mist" : "bg-foam-warm",
                )}
              >
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-tide"
                >
                  <Glyph name={moment.icon} size={18} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-mono text-[15px] font-bold tabular-nums">
                    {moment.time}
                  </span>
                  <span className="text-[12px] leading-snug text-ink-soft">
                    {moment.label}
                  </span>
                </span>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>

      <details className="group rounded-[var(--radius-soft)] bg-foam-warm">
        <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
          <Glyph name="Info" size={18} className="shrink-0 text-tide" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-[14px] font-semibold">{dict.booking.moreInfoTitle}</span>
            <span className="text-[12.5px] leading-snug text-ink-soft">
              {dict.booking.moreInfoLede}
            </span>
          </span>
          <Glyph
            name="ChevronDown"
            size={18}
            className="shrink-0 text-ink-soft transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <div className="flex flex-col items-start gap-2 px-4 pb-4 pl-11 text-[13.5px] leading-relaxed text-ink-soft">
          <p>
            <span className="font-semibold text-ink">{dict.booking.meetingTitle}:</span>{" "}
            {site.meetingPoint}. {dict.booking.meetingBody}
          </p>
          <a
            href={site.meetingPointMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-tide hover:text-tide-deep"
          >
            <Glyph name="MapPin" size={15} />
            {dict.booking.openMaps}
          </a>
        </div>
      </details>
    </div>
  );
}

type Moment = {
  id: string;
  icon: GlyphName;
  time: string;
  label: string;
  lead?: boolean;
};

/** Drops named values into a dictionary line, `{time}` style. */
function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
