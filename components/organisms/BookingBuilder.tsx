"use client";

import { m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ActionButton } from "@/components/atoms/ActionButton";
import { ActionLink } from "@/components/atoms/ActionLink";
import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { Glyph } from "@/components/atoms/Glyph";
import { AddOnRow } from "@/components/molecules/AddOnRow";
import { BookingStep } from "@/components/molecules/BookingStep";
import { DatePickerCalendar } from "@/components/molecules/DatePickerCalendar";
import { FieldError } from "@/components/molecules/FieldError";
import { PackageChoiceCard } from "@/components/molecules/PackageChoiceCard";
import {
  StepTracker,
  type TrackerStep,
} from "@/components/molecules/StepTracker";
import { StayRow } from "@/components/molecules/StayRow";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { PaxStepper } from "@/components/molecules/PaxStepper";
import { BookingReview } from "@/components/organisms/BookingReview";
import { PickupStep } from "@/components/organisms/PickupStep";
import { QuoteSummary } from "@/components/organisms/QuoteSummary";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useQuoteSelection } from "@/components/providers/QuoteProvider";
import { useCatalog } from "@/components/providers/CatalogProvider";
import type { BoatType } from "@/content/types";
import {
  addOnsForPackage,
  packageById,
  packagesForBoat,
  pickupById,
  resolvePickupId,
} from "@/lib/catalog/select";
import { pickText } from "@/lib/catalog/text";
import { formatUnits } from "@/lib/currency";
import { formatShortDate } from "@/lib/date";
import type { Dictionary } from "@/lib/i18n";
import {
  hasPickupAnswer,
  isFlatRate,
  quote,
  type Selection,
} from "@/lib/pricing";
import { viewQuote } from "@/lib/quoteView";
import { buildWhatsAppMessage, whatsAppLink } from "@/lib/whatsapp";

/**
 * The whole booking flow. Nothing is submitted from here: the traveller builds
 * a quote, sees the arithmetic, and hands it to WhatsApp, which is how this
 * business actually takes bookings.
 *
 * It asks one thing at a time: which morning, then which trip and how many of
 * you, then where you are staying, then anything to add, and closes on a
 * review of all four with the send button under it. The five open panels it replaced put every
 * question on screen at once, which read as a form to fill in rather than a
 * decision to make, and buried the send button under a page of scrolling.
 *
 * All four steps live on one page and one piece of state, so nothing is lost
 * stepping back, and the rail at the top returns you to any step you have
 * already opened.
 */
/*
  There is exactly one of these on the page, so the pickup control can carry a
  fixed id and the step that holds it can address it by name. The alternative,
  threading a ref through the picker, buys nothing here and costs two props.
*/
const PICKUP_FIELD_ID = "booking-pickup";

/*
  The morning comes first. Whether a boat is going out on the day the traveller
  has free is the question they arrive with, and a trip chosen before it is a
  trip they may have to unpick. The client asked for this order.
*/
const STEP_IDS = ["date", "package", "pickup", "addons", "review"] as const;
type StepId = (typeof STEP_IDS)[number];
const LAST_STEP = STEP_IDS.length - 1;
const stepIndex = (id: StepId) => STEP_IDS.indexOf(id);

export function BookingBuilder({
  dict,
  serverToday,
  initialPackageId,
}: {
  dict: Dictionary;
  /** Today in Lovina when the server rendered the page. */
  serverToday: string;
  /** Set when the reader pressed a trip on the packages page to get here. */
  initialPackageId?: string;
}) {
  const { locale, currency, usdRate } = usePreferences();
  const catalog = useCatalog();
  const {
    selection,
    setDate,
    setPackage,
    setParty,
    toggleAddOn,
    setAddOnUnits,
    setStay,
  } = useQuoteSelection();

  /*
    The selection is shared with the rest of the site and lives above this
    page, so a package arriving in the URL can only be pushed into it after
    the render that reads the URL. That leaves one frame where the two
    disagree, and this page must not spend that frame showing the wrong trip:
    until the shared state catches up, everything below reads `active`, which
    is the selection with the requested package already in it. The server
    renders that same frame, so the first paint is right as well.
  */
  const [appliedId, setAppliedId] = useState<string | null>(null);
  const pending =
    initialPackageId && initialPackageId !== appliedId ? initialPackageId : null;

  useEffect(() => {
    if (!pending) return;
    setPackage(pending);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAppliedId(pending);
  }, [pending, setPackage]);

  const base: Selection = pending
    ? { ...selection, packageId: pending, addOnIds: [] }
    : selection;
  // A pickup area the operator has since hidden counts as unanswered.
  const active: Selection = {
    ...base,
    pickupId: resolvePickupId(catalog, base.pickupId),
  };

  /*
    Two numbers rather than one. `step` is what is on screen; `reachable` is
    how far the traveller has got, and it only ever grows. Stepping back to
    change the date must not shut the steps that were already answered.
  */
  const [step, setStep] = useState(0);
  const [reachable, setReachable] = useState(0);
  const flowRef = useRef<HTMLDivElement>(null);

  /*
    Nothing is validated while the reader is still filling a step in. A field
    they have not reached yet is not a mistake, and marking it as one is the
    fastest way to make a form feel hostile. The check runs on the press that
    would have moved them on, and the message clears itself the moment the
    answer arrives.
  */
  const [attempted, setAttempted] = useState(false);
  const stepId: StepId = STEP_IDS[step];

  const dateMissing = !active.date;
  const pickupMissing = !hasPickupAnswer(active);

  const dateError =
    attempted && stepId === "date" && dateMissing
      ? dict.booking.errorDate
      : undefined;
  const pickupError =
    attempted && stepId === "pickup" && pickupMissing
      ? dict.booking.errorPickup
      : undefined;

  /*
    The panel is taller than the rail above it, so a move between steps that
    left the scroll alone would drop the traveller into the middle of the next
    question with its heading off screen. The offset clears the sticky header.
  */
  const goTo = (next: number) => {
    setStep(next);
    setReachable((far) => Math.max(far, next));
    setAttempted(false);

    const top = flowRef.current?.getBoundingClientRect().top;
    if (top === undefined) return;
    window.scrollTo({ top: top + window.scrollY - 104, behavior: "smooth" });
  };

  /*
    The date and the pickup area are the two answers the message cannot be
    rebuilt without. Everything else on the flow has a sensible default already
    selected, but the pickup time is derived from where the guest is staying,
    and a quote that leaves without either puts a driver at the wrong door on a
    morning nobody agreed to.
  */
  const blocked =
    (stepId === "date" && dateMissing) || (stepId === "pickup" && pickupMissing);

  const advance = () => {
    if (blocked) {
      setAttempted(true);
      if (stepId === "pickup") {
        const field = document.getElementById(PICKUP_FIELD_ID);
        field?.scrollIntoView({ behavior: "smooth", block: "center" });
        // The scroll is already running, so focus must not start a second one.
        field?.focus({ preventScroll: true });
      }
      return;
    }
    goTo(Math.min(LAST_STEP, step + 1));
  };

  /*
    The last step cannot be reached with the date or the pickup area still
    empty, so this should never fire. It stays because the two can be emptied
    again after the fact (the rail walks back to any answered step, and the
    area select has a blank option), and a message sent from that state would
    put a driver at the wrong door. It returns the traveller to the step that
    is missing its answer rather than refusing in place.
  */
  const guardSend = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const missing = dateMissing
      ? stepIndex("date")
      : pickupMissing
        ? stepIndex("pickup")
        : null;
    if (missing === null) return;

    event.preventDefault();
    goTo(missing);
    setAttempted(true);
  };

  const chosen = packageById(catalog, active.packageId);
  const availableAddOns = chosen ? addOnsForPackage(catalog, chosen) : [];
  const adults = active.pax - active.freeChildren;

  // The group size hint promises the price falls as you add people, which is a
  // lie on the open trip and precisely the lie that made a solo guest assume
  // the cheap rate was not for them. The flat packages get their own line.
  const paxHint =
    chosen && isFlatRate(chosen.tiers)
      ? dict.booking.stepPaxHintFlat
      : dict.booking.stepPaxHint;

  // Priced once, here, and handed to both the receipt and the phone bar.
  const view = viewQuote(quote(active, catalog), currency, usdRate);
  const message = buildWhatsAppMessage(active, view, dict, locale, currency, catalog);

  /*
    The first step is split by boat, and the tab is read off the chosen package
    rather than kept in a state beside it. Two sources of truth here would let
    the list show one boat while the summary priced the other, which is the
    confusion the split was meant to end.
  */
  const boat: BoatType = chosen?.boat ?? "sharing";
  const shownPackages = packagesForBoat(catalog, boat);

  const chooseBoat = (next: BoatType) => {
    if (next === boat) return;
    // Switching boat takes that boat's first trip with it, so the answer on
    // the rail always names something the reader can see on the screen.
    const first = packagesForBoat(catalog, next)[0];
    if (first) setPackage(first.id);
  };

  const dateAnswer = active.date
    ? formatShortDate(active.date, locale)
    : dict.booking.notChosen;

  const packageLine = view.lines.find((line) => line.id.startsWith("package:"));
  const pickupArea =
    active.pickupMode === "pickup" && active.pickupId
      ? pickupById(catalog, active.pickupId)
      : undefined;

  /*
    The running total on the pickup step says what it is made of, in one
    line, so the figure does not jump without a reason when an area with a
    transfer charge is chosen.
  */
  const addOnUnits = view.lines
    .filter((line) => line.id.startsWith("addon:"))
    .reduce((sum, line) => sum + line.displayTotal, 0);
  const pickupUnits =
    view.lines.find((line) => line.id.startsWith("pickup:"))?.displayTotal ?? 0;
  const runningParts = [
    packageLine
      ? `${dict.booking.runningPackage} (${packageLine.units} ${dict.common.people} × ${formatUnits(packageLine.displayUnit, currency)})`
      : null,
    pickupArea
      ? `${dict.booking.runningPickup} (${formatUnits(pickupUnits, currency)})`
      : null,
    addOnUnits > 0
      ? `${dict.booking.runningAddOns} (${formatUnits(addOnUnits, currency)})`
      : null,
  ].filter(Boolean);

  const pickupAnswer =
    active.pickupMode === "self"
      ? dict.booking.pickupSelfAnswer
      : active.pickupId
        ? (pickupById(catalog, active.pickupId)?.name ?? dict.booking.notChosen)
        : dict.booking.notChosen;

  const packageAnswer = chosen ? pickText(chosen.name, locale) : dict.booking.notChosen;

  const partyAnswer =
    active.freeChildren > 0
      ? `${adults} + ${active.freeChildren} ${dict.common.people}`
      : `${adults} ${dict.common.people}`;

  /*
    A count, not a list. This is the one step that can hold several answers at
    once, and spelling all of them out turned its line on the rail into a
    paragraph the moment a guest ticked more than one. The names are already
    ticked on the step itself and priced out by name in the receipt, so the
    rail only has to carry how many.
  */
  const extrasCount = active.addOnIds.length + (active.stay ? 1 : 0);
  const addOnAnswer =
    extrasCount > 0
      ? `${extrasCount} ${dict.booking.chosenCount}`
      : dict.booking.reviewNoAddOns;

  /*
    Four discs, not five. The review is where the rail leads rather than one
    more question on it, so on that step every disc reads as answered and
    none is marked current.
  */
  const trackerSteps: TrackerStep[] = [
    {
      id: "date",
      title: dict.booking.stepDate,
      hint: dict.booking.trackDate,
      answer: dateAnswer,
      done: Boolean(active.date),
    },
    {
      id: "package",
      title: dict.booking.stepPackage,
      hint: dict.booking.trackPackage,
      answer: `${packageAnswer} · ${partyAnswer}`,
      done: Boolean(chosen) && reachable > stepIndex("package"),
    },
    {
      id: "pickup",
      title: dict.booking.stepPickup,
      hint: dict.booking.trackPickup,
      answer: pickupAnswer,
      done: hasPickupAnswer(active) && reachable > stepIndex("pickup"),
    },
    {
      id: "addons",
      title: dict.booking.stepAddOns,
      hint: dict.booking.trackAddOns,
      answer: addOnAnswer,
      done: reachable > stepIndex("addons"),
    },
  ];

  const titles: Record<StepId, string> = {
    package: dict.booking.stepPackage,
    date: dict.booking.stepDate,
    pickup: dict.booking.stepPickup,
    addons: dict.booking.stepAddOns,
    review: dict.booking.stepReview,
  };

  const hints: Record<StepId, string> = {
    package: dict.booking.stepPackageHint,
    date: dict.booking.stepDateHint,
    pickup: dict.booking.stepPickupHint,
    addons: dict.booking.stepAddOnsHint,
    review: dict.booking.stepReviewHint,
  };

  return (
    <div ref={flowRef} className="flex min-w-0 flex-col gap-7">
      <StepTracker
        steps={trackerSteps}
        current={step}
        reachable={reachable}
        onSelect={goTo}
      />

      {/*
        Keyed on the step, so React rebuilds the panel and Framer replays the
        entrance on every move.

        It slides and it does not fade. Every other entrance on the site starts
        at zero opacity, but those are decoration on copy that is already on
        the page: this panel is the page, and it is rebuilt four times on the
        way through the flow. An entrance that begins invisible is an entrance
        that can leave the whole form invisible if the frames it needs are
        never scheduled, which is what happens in a background tab. Starting at
        full opacity and only moving means the worst a starved frame can do is
        leave the panel fourteen pixels low.
      */}
      <m.div
        key={stepId}
        initial={{ y: 14 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.8 }}
      >
        <BookingStep title={titles[stepId]} hint={hints[stepId]}>
          {stepId === "package" ? (
            <>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <SegmentedToggle<BoatType>
                  label={dict.packages.boatFilterLabel}
                  value={boat}
                  onChange={chooseBoat}
                  options={[
                    {
                      value: "sharing",
                      label: dict.packages.sharingTab,
                      icon: "Users",
                    },
                    {
                      value: "private",
                      label: dict.packages.privateTab,
                      icon: "Anchor",
                    },
                  ]}
                />
                <p className="flex items-center gap-2.5 rounded-xl bg-mist px-3.5 py-2.5 text-[12.5px] leading-snug text-ink sm:max-w-[15rem]">
                  <Glyph
                    name={boat === "private" ? "Anchor" : "Users"}
                    size={16}
                    className="shrink-0 text-tide"
                  />
                  {boat === "private"
                    ? dict.booking.boatNotePrivate
                    : dict.booking.boatNoteSharing}
                </p>
              </div>
              <ul className="flex flex-col gap-3">
                {shownPackages.map((pkg) => (
                  <PackageChoiceCard
                    key={pkg.id}
                    pkg={pkg}
                    dict={dict}
                    locale={locale}
                    currency={currency}
                    selected={pkg.id === active.packageId}
                    onSelect={() => setPackage(pkg.id)}
                  />
                ))}
              </ul>

              {/*
                How many of you is the same decision as which boat: the price
                the cards quote only becomes a real number once the group is
                named, so the two belong on one step rather than two.
              */}
              <div className="mt-8">
                <h3 className="font-display text-[1.15rem] leading-tight">
                  {dict.booking.stepPax}
                </h3>
                <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">
                  {paxHint}
                </p>
                <PaxStepper
                  label={dict.booking.adults}
                  value={adults}
                  min={1}
                  max={20}
                  onChange={(next) => setParty(next, active.freeChildren)}
                />
                <PaxStepper
                  label={dict.booking.children}
                  hint={dict.booking.childrenFree}
                  value={active.freeChildren}
                  min={0}
                  max={10}
                  onChange={(next) => setParty(adults, next)}
                />
                {packageLine ? (
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-[var(--radius-soft)] bg-mist px-4 py-3.5 text-[14px] text-ink">
                    <span className="inline-flex items-center gap-2">
                      <Glyph name="Users" size={17} className="text-tide" />
                      {packageLine.units} {dict.common.people}
                    </span>
                    <span aria-hidden className="h-5 w-0.5 rounded-full bg-line" />
                    <span>
                      <span className="font-semibold tabular-nums">
                        {formatUnits(packageLine.displayUnit, currency)}
                      </span>{" "}
                      <span className="text-ink-soft">{dict.packages.perPerson}</span>
                    </span>
                    <span aria-hidden className="h-5 w-0.5 rounded-full bg-line" />
                    <span>
                      {dict.booking.paxTotal}:{" "}
                      <span className="font-display text-[1.1rem] font-bold tabular-nums">
                        {formatUnits(packageLine.displayTotal, currency)}
                      </span>
                    </span>
                  </p>
                ) : null}
              </div>
            </>
          ) : null}

          {stepId === "date" ? (
            <>
              <DatePickerCalendar
                dict={dict}
                locale={locale}
                serverToday={serverToday}
                value={active.date ?? null}
                onChange={setDate}
              />
              {dateError ? (
                <div className="mt-4">
                  <FieldError id="booking-date-error">{dateError}</FieldError>
                </div>
              ) : null}
            </>
          ) : null}

          {stepId === "pickup" ? (
            <PickupStep dict={dict} fieldId={PICKUP_FIELD_ID} error={pickupError} />
          ) : null}

          {stepId === "addons" ? (
            <>
              <ul className="flex flex-col gap-3">
                {availableAddOns.map((addOn) => (
                  <AddOnRow
                    key={addOn.id}
                    addOn={addOn}
                    dict={dict}
                    currency={currency}
                    selected={active.addOnIds.includes(addOn.id)}
                    onToggle={() => toggleAddOn(addOn.id)}
                    units={active.addOnUnits?.[addOn.id] ?? active.pax}
                    onUnitsChange={(units) => setAddOnUnits(addOn.id, units)}
                  />
                ))}
                <StayRow
                  dict={dict}
                  locale={locale}
                  value={active.stay ?? null}
                  onChange={setStay}
                  tripDate={active.date ?? null}
                  hasPickup={Boolean(pickupArea)}
                />
              </ul>
              <p className="mt-4 flex items-center gap-2.5 rounded-xl bg-mist px-4 py-3 text-[13px] text-ink">
                <Glyph name="Info" size={16} className="shrink-0 text-tide" />
                {dict.booking.addOnsSeasonNote}
              </p>
            </>
          ) : null}

          {stepId === "review" ? (
            <BookingReview
              selection={active}
              view={view}
              dict={dict}
              locale={locale}
              currency={currency}
              onEdit={(target) => goTo(stepIndex(target))}
            />
          ) : null}
        </BookingStep>
      </m.div>

      {/*
        The running total rides the pickup step only. The package step prices
        the party inside its own panel, the add-ons step has the full receipt
        under it, and the review prints the arithmetic line by line.
      */}
      {stepId === "pickup" ? (
        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-soft)] bg-abyss px-5 py-4 text-foam shadow-lift">
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-[15px] font-semibold">{dict.booking.runningTotal}</span>
            {runningParts.length > 0 ? (
              <span className="text-[12px] leading-snug text-foam/70">
                {runningParts.join(" + ")}
              </span>
            ) : null}
          </span>
          <span className="shrink-0 font-display text-[1.5rem] leading-none tabular-nums">
            {formatUnits(view.displayTotal, currency)}
          </span>
        </div>
      ) : null}

      {stepId === "addons" ? (
        <QuoteSummary
          view={view}
          dict={dict}
          locale={locale}
          currency={currency}
          date={active.date}
          stay={Boolean(active.stay)}
        />
      ) : null}

      {/*
        On the review the forward button becomes the send. It is the only
        place on the page the trip can leave for WhatsApp, and the step that
        carries it cannot be reached until the date and the pickup are in.
      */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ActionButton
          variant="quiet"
          onClick={() => goTo(step - 1)}
          disabled={step === 0}
          className="self-start sm:self-auto"
        >
          <span className="inline-flex items-center gap-1.5">
            <Glyph name="ArrowRight" size={16} className="rotate-180" />
            {dict.booking.back}
          </span>
        </ActionButton>

        {step === LAST_STEP ? (
          <ActionLink
            href={whatsAppLink(message)}
            size="lg"
            variant="primary"
            external
            mark={<WhatsAppGlyph size={20} />}
            icon="ArrowRight"
            onClick={guardSend}
            className="w-full sm:w-auto"
          >
            {dict.booking.whatsappCta}
          </ActionLink>
        ) : (
          <ActionButton
            variant="primary"
            icon="ArrowRight"
            onClick={advance}
            className="self-end sm:self-auto"
          >
            {dict.booking.next}
          </ActionButton>
        )}
      </div>

      {step === LAST_STEP ? (
        <p className="flex flex-col items-center gap-0.5 text-center text-[12.5px] text-ink-soft">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
            <Glyph name="Lock" size={14} />
            {dict.booking.noPayment}
          </span>
          <span>{dict.booking.afterSend}</span>
        </p>
      ) : null}
    </div>
  );
}
