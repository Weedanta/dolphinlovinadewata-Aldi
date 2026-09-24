"use client";

import { useId } from "react";
import { Cluster } from "@/components/atoms/Cluster";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { FieldError } from "@/components/molecules/FieldError";
import { PackagePhoto } from "@/components/molecules/PackagePhoto";
import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { Stack } from "@/components/atoms/Stack";
import { TimeStamp } from "@/components/atoms/TimeStamp";
import { TimeCardRow } from "@/components/organisms/TimeCardRow";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useQuoteSelection } from "@/components/providers/QuoteProvider";
import { DEPARTURE_MINUTES } from "@/content/itinerary";
import { MEETING_MINUTES, pickupById, pickupMinutes } from "@/lib/catalog/select";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import type { PickupMode } from "@/lib/pricing";

/**
 * The hero's working part. Choosing where you are staying answers the question
 * every traveller actually has, which is what time they need to be awake, and
 * it puts that answer at the head of the three times that follow from it.
 */
export function PickupPicker({
  dict,
  fieldId,
  error,
  withMode,
}: {
  dict: Dictionary;
  /**
   * Supplied by the booking flow, which has to be able to reach this control
   * from the button at the far end of the page to move focus onto it. On the
   * home page nothing needs to address it, so it falls back to a generated id.
   */
  fieldId?: string;
  /** Set once the reader has tried to send a quote with no area chosen. */
  error?: string;
  /**
   * Asks whether the guest wants collecting at all before asking from where.
   * On the booking page that is a real question with a charge attached. On the
   * home page the control is only a way of looking up a wake-up time, so the
   * question would be noise and the areas stand on their own.
   */
  withMode?: boolean;
}) {
  const generatedId = useId();
  const selectId = fieldId ?? generatedId;
  const errorId = `${selectId}-error`;
  const { currency } = usePreferences();
  const catalog = useCatalog();
  const { selection, setPickup, setPickupMode } = useQuoteSelection();

  // Only the booking page asks, so only the booking page can be answered
  // "I will make my own way" -- everywhere else the picker stays a lookup.
  const self = withMode && selection.pickupMode === "self";

  const area = selection.pickupId ? pickupById(catalog, selection.pickupId) : null;
  // "Area Lainnya" has no set time, so it has no pickup card either.
  const departure = area && !area.onRequest ? pickupMinutes(area) : null;

  /*
    The pickup card only appears once an area is chosen, and it is the only one
    filled, because it is the only one of the three that moves. The meeting time
    and the departure are the same every morning.
  */
  const entries = [
    ...(!self && area && departure !== null
      ? [
          {
            id: "pickup",
            atMinutes: departure,
            label: dict.schedule.pickup,
            emphasis: true,
            approx: true,
          },
        ]
      : []),
    {
      id: "meeting",
      atMinutes: MEETING_MINUTES,
      label: dict.schedule.meeting,
    },
    {
      id: "departure",
      atMinutes: DEPARTURE_MINUTES,
      label: dict.schedule.departure,
    },
  ];

  return (
    <Stack gap="md">
      {withMode ? (
        <Stack gap="sm">
          <span className="text-[14.5px] font-semibold">
            {dict.booking.pickupModeQuestion}
          </span>
          <SegmentedToggle<PickupMode>
            label={dict.booking.pickupModeQuestion}
            value={selection.pickupMode}
            onChange={setPickupMode}
            options={[
              { value: "pickup", label: dict.booking.pickupModePickup, icon: "Car" },
              { value: "self", label: dict.booking.pickupModeSelf, icon: "MapPin" },
            ]}
          />
        </Stack>
      ) : null}

      {self ? (
        <p className="text-sm leading-relaxed text-ink-soft">
          {dict.booking.pickupSelfNote}
        </p>
      ) : (
        <>
          <Stack gap="sm">
            {/*
              A real label, not a kicker: it names the control underneath it
              and the select is addressed by it, so it stays. Only the small
              caps treatment goes.
            */}
            <label htmlFor={selectId} className="text-[14.5px] font-semibold">
              {dict.hero.pickupLabel}
            </label>

            <div className="relative">
              <select
                id={selectId}
                value={selection.pickupId ?? ""}
                onChange={(event) => setPickup(event.target.value || null)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className={cn(
                  `min-h-14 w-full cursor-pointer appearance-none rounded-full border-2 bg-white px-5
                  pr-12 text-[15px] font-medium text-ink transition-colors duration-300
                  hover:border-tide focus:border-tide`,
                  // Weight, not hue: an unanswered field takes the ink edge, which
                  // is the darkest rule on a paper section and reads as unfinished
                  // next to every other control still wearing the quiet sand line.
                  error ? "border-ink" : "border-line",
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
                className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 opacity-60"
              />
            </div>

            {error ? <FieldError id={errorId}>{error}</FieldError> : null}
          </Stack>

          {area?.photoUrl ? (
            <PackagePhoto key={area.id} src={area.photoUrl} alt={area.name} ratio="compact" />
          ) : null}

          {area?.onRequest ? (
            <p className="text-sm">{dict.hero.pickupOnRequest}</p>
          ) : area && departure !== null ? (
            <Stack gap="xs">
              <Cluster gap="xs" align="baseline">
                <span className="text-sm opacity-70">
                  {dict.hero.pickupResultLead}
                </span>
                <span className="font-mono text-lg font-medium tracking-tight">
                  ±<TimeStamp minutes={departure} size="lg" className="font-medium" />
                </span>
                <span className="text-sm opacity-70">
                  {dict.hero.pickupResultTrail}
                </span>
                <span className="text-sm">{area.name}</span>
              </Cluster>
              <Cluster gap="xs" align="baseline">
                {area.surchargeIdr > 0 ? (
                  <>
                    <span className="text-sm opacity-70">
                      {dict.hero.surcharge}
                    </span>
                    {/*
                      The charge is per vehicle, not per head, and a group of
                      four reading it as four fares is the one misreading that
                      loses a booking. The unit sits flush against the figure,
                      so it reads as one price rather than a price and a note.
                    */}
                    <span className="inline-flex items-baseline">
                      <span className="text-sm">±</span>
                      <Price
                        amountIdr={area.surchargeIdr}
                        currency={currency}
                        size="sm"
                      />
                      <span className="text-sm opacity-70">
                        {dict.hero.surchargeUnit}
                      </span>
                    </span>
                  </>
                ) : (
                  <span className="text-sm opacity-70">
                    {dict.hero.surchargeFree}
                  </span>
                )}
              </Cluster>
              <p className="text-xs italic leading-relaxed opacity-70">{dict.hero.pickupNote}</p>
            </Stack>
          ) : (
            <p className="text-sm opacity-60">{dict.hero.pickupIdle}</p>
          )}
        </>
      )}

      <TimeCardRow entries={entries} caption={dict.schedule.caption} />
    </Stack>
  );
}
