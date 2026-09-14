"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ActionButton } from "@/components/atoms/ActionButton";
import { Price } from "@/components/atoms/Price";
import { AddOnRow } from "@/components/molecules/AddOnRow";
import { BookingStep } from "@/components/molecules/BookingStep";
import { DatePickerCalendar } from "@/components/molecules/DatePickerCalendar";
import { FieldError } from "@/components/molecules/FieldError";
import { PackageChoiceCard } from "@/components/molecules/PackageChoiceCard";
import {
  StepTracker,
  type TrackerStep,
} from "@/components/molecules/StepTracker";
import { SegmentedToggle } from "@/components/atoms/SegmentedToggle";
import { PaxStepper } from "@/components/molecules/PaxStepper";
import { PickupPicker } from "@/components/organisms/PickupPicker";
import { QuoteSummary } from "@/components/organisms/QuoteSummary";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { useQuoteSelection } from "@/components/providers/QuoteProvider";
import { addOnsForPackage } from "@/content/addons";
import { packageById, packagesForBoat } from "@/content/packages";
import type { BoatType } from "@/content/types";
import { formatUnits } from "@/lib/currency";
import { formatShortDate } from "@/lib/date";
import type { Dictionary } from "@/lib/i18n";
import {
  hasPickupAnswer,
  isFlatRate,
  quote,
  resolveTier,
  type Selection,
} from "@/lib/pricing";
import { viewQuote } from "@/lib/quoteView";
import { buildWhatsAppMessage, pickupAreaName } from "@/lib/whatsapp";

/**
 * The whole booking flow. Nothing is submitted from here: the traveller builds
 * a quote, sees the arithmetic, and hands it to WhatsApp, which is how this
 * business actually takes bookings.
 *
 * It asks one thing at a time: which morning, then which trip and how many of
 * you, then where you are staying, then anything to add. The five open panels it replaced put every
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
const STEP_IDS = ["date", "package", "pickup", "addons"] as const;
type StepId = (typeof STEP_IDS)[number];
const LAST_STEP = STEP_IDS.length - 1;
const stepIndex = (id: StepId) => STEP_IDS.indexOf(id);

export function BookingBuilder({
  dict,
  initialPackageId,
}: {
  dict: Dictionary;
  /** Set when the reader pressed a trip on the packages page to get here. */
  initialPackageId?: string;
}) {
  const { locale, currency, usdRate } = usePreferences();
  const { selection, setDate, setPackage, setParty, toggleAddOn } =
    useQuoteSelection();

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

  const active: Selection = pending
    ? { ...selection, packageId: pending, addOnIds: [] }
    : selection;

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
    again after the fact -- the rail walks back to any answered step, and the
    area select has a blank option -- and a message sent from that state would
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

  const chosen = packageById(active.packageId);
  const availableAddOns = chosen ? addOnsForPackage(chosen) : [];
  const adults = active.pax - active.freeChildren;
  const activeTier = chosen ? resolveTier(adults, chosen.tiers) : null;

  // The group size hint promises the price falls as you add people, which is a
  // lie on the open trip and precisely the lie that made a solo guest assume
  // the cheap rate was not for them. The flat packages get their own line.
  const paxHint =
    chosen && isFlatRate(chosen.tiers)
      ? dict.booking.stepPaxHintFlat
      : dict.booking.stepPaxHint;

  // Priced once, here, and handed to both the receipt and the phone bar.
  const view = viewQuote(quote(active), currency, usdRate);
  const message = buildWhatsAppMessage(active, view, dict, locale, currency);

  /*
    The first step is split by boat, and the tab is read off the chosen package
    rather than kept in a state beside it. Two sources of truth here would let
    the list show one boat while the summary priced the other, which is the
    confusion the split was meant to end.
  */
  const boat: BoatType = chosen?.boat ?? "sharing";
  const shownPackages = packagesForBoat(boat);

  const chooseBoat = (next: BoatType) => {
    if (next === boat) return;
    // Switching boat takes that boat's first trip with it, so the answer on
    // the rail always names something the reader can see on the screen.
    const first = packagesForBoat(next)[0];
    if (first) setPackage(first.id);
  };

  const dateAnswer = active.date
    ? formatShortDate(active.date, locale)
    : dict.booking.notChosen;

  const pickupAnswer =
    active.pickupMode === "self"
      ? dict.booking.pickupSelfAnswer
      : active.pickupId
        ? pickupAreaName(active.pickupId, locale)
        : dict.booking.notChosen;

  const packageAnswer = chosen
    ? dict.packageNames[chosen.id as keyof typeof dict.packageNames]
    : dict.booking.notChosen;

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
  const addOnAnswer =
    active.addOnIds.length > 0
      ? `${active.addOnIds.length} ${dict.booking.chosenCount}`
      : undefined;

  const trackerSteps: TrackerStep[] = [
    {
      id: "date",
      title: dict.booking.stepDate,
      answer: dateAnswer,
      done: Boolean(active.date),
    },
    {
      id: "package",
      title: dict.booking.stepPackage,
      answer: `${packageAnswer} · ${partyAnswer}`,
      done: Boolean(chosen) && reachable > stepIndex("package"),
    },
    {
      id: "pickup",
      title: dict.booking.stepPickup,
      answer: pickupAnswer,
      done: hasPickupAnswer(active),
    },
    {
      id: "addons",
      title: dict.booking.stepAddOns,
      answer: addOnAnswer,
      done: active.addOnIds.length > 0,
    },
  ];

  const titles: Record<StepId, string> = {
    package: dict.booking.stepPackage,
    date: dict.booking.stepDate,
    pickup: dict.booking.stepPickup,
    addons: dict.booking.stepAddOns,
  };

  const hints: Record<StepId, string> = {
    package: dict.booking.stepPackageHint,
    date: dict.booking.stepDateHint,
    pickup: dict.booking.stepPickupHint,
    addons: dict.booking.stepAddOnsHint,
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
      <motion.div
        key={stepId}
        initial={{ y: 14 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.8 }}
      >
        <BookingStep title={titles[stepId]} hint={hints[stepId]}>
          {stepId === "package" ? (
            <>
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
                className="mb-4"
              />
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
                {activeTier ? (
                  <p className="mt-4 flex flex-wrap items-baseline gap-1.5 rounded-[var(--radius-soft)] bg-foam-warm px-4 py-3 text-sm text-ink-soft">
                    <span>{adults} x</span>
                    <Price
                      amountIdr={activeTier.pricePerPersonIdr}
                      currency={currency}
                      size="sm"
                    />
                    <span>{dict.packages.perPerson}</span>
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
            <PickupPicker
              dict={dict}
              fieldId={PICKUP_FIELD_ID}
              error={pickupError}
              withMode
            />
          ) : null}

          {stepId === "addons" ? (
            availableAddOns.length === 0 ? (
              <p className="text-sm text-ink-soft">{dict.addOns.unavailable}</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {availableAddOns.map((addOn) => (
                  <AddOnRow
                    key={addOn.id}
                    addOn={addOn}
                    dict={dict}
                    currency={currency}
                    selected={active.addOnIds.includes(addOn.id)}
                    onToggle={() => toggleAddOn(addOn.id)}
                  />
                ))}
              </ul>
            )
          ) : null}
        </BookingStep>
      </motion.div>

      {/*
        The running total, on every step but the last, where the receipt below
        prints the same figure with the arithmetic behind it. It rides directly
        above the button that moves the reader on, which is where they are
        looking when they decide whether to.
      */}
      {stepId === "addons" ? null : (
        <div className="flex items-center justify-between gap-4 rounded-[var(--radius-soft)] bg-abyss px-5 py-3.5 text-foam">
          <span className="text-[14px] text-foam/70">{dict.booking.total}</span>
          <span className="font-display text-[1.4rem] leading-none tabular-nums">
            {formatUnits(view.displayTotal, currency)}
          </span>
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <ActionButton
          variant="quiet"
          onClick={() => goTo(step - 1)}
          disabled={step === 0}
        >
          {dict.booking.back}
        </ActionButton>

        {step < LAST_STEP ? (
          <ActionButton variant="primary" icon="ArrowRight" onClick={advance}>
            {dict.booking.next}
          </ActionButton>
        ) : null}
      </div>

      {/*
        The receipt, and the only place on the page the trip can actually be
        sent. It arrives on the last step and nowhere before it, so the message
        cannot leave until every question that shapes it has been answered: the
        step that carries it is unreachable until the date and the pickup area
        are both in. It used to sit in a column of its own beside the flow,
        which put the send button next to question one.
      */}
      {stepId === "addons" ? (
        <QuoteSummary
          view={view}
          message={message}
          dict={dict}
          locale={locale}
          currency={currency}
          date={active.date}
          onSend={guardSend}
        />
      ) : null}
    </div>
  );
}
