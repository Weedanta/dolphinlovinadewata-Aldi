"use client";

import { useEffect, useState } from "react";
import { WhatsAppGlyph } from "@/components/atoms/BrandGlyph";
import { ActionLink } from "@/components/atoms/ActionLink";
import { Price } from "@/components/atoms/Price";
import { AddOnRow } from "@/components/molecules/AddOnRow";
import { BookingStep } from "@/components/molecules/BookingStep";
import { PackageChoiceCard } from "@/components/molecules/PackageChoiceCard";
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
import type { Dictionary } from "@/lib/i18n";
import {
  hasPickupAnswer,
  isFlatRate,
  quote,
  resolveTier,
  type Selection,
} from "@/lib/pricing";
import { viewQuote } from "@/lib/quoteView";
import {
  buildWhatsAppMessage,
  pickupAreaName,
  whatsAppLink,
} from "@/lib/whatsapp";

/**
 * The whole booking flow. Nothing is submitted from here: the traveller builds
 * a quote, sees the arithmetic, and hands it to WhatsApp, which is how this
 * business actually takes bookings.
 *
 * It is written as four numbered steps rather than four captioned blocks. Each
 * one says what it is for and repeats your answer back, the receipt stays on
 * screen beside them, and on a phone the total and the one button that matters
 * are pinned to the bottom of the window, so the flow never ends in a dead
 * scroll.
 */
/*
  There is exactly one of these on the page, so the pickup control can carry a
  fixed id and the button at the far end of the flow can address it by name.
  The alternative, threading a ref through the summary and the phone bar, buys
  nothing here and costs two more props.
*/
const PICKUP_FIELD_ID = "booking-pickup";

export function BookingBuilder({
  dict,
  initialPackageId,
}: {
  dict: Dictionary;
  /** Set when the reader pressed a trip on the packages page to get here. */
  initialPackageId?: string;
}) {
  const { locale, currency, usdRate } = usePreferences();
  const { selection, setPackage, setParty, toggleAddOn } = useQuoteSelection();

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
    Nothing is validated while the reader is still filling the flow in. A field
    they have not reached yet is not a mistake, and marking it as one is the
    fastest way to make a form feel hostile. The check runs once, on the press
    that would have sent the quote, and from then on the message clears itself
    the moment the area is chosen.
  */
  const [attempted, setAttempted] = useState(false);
  const pickupError =
    attempted && !hasPickupAnswer(active) ? dict.booking.errorPickup : undefined;

  /*
    The pickup area is the one answer the message cannot be rebuilt without:
    every other step has a sensible default already selected, but the pickup
    time is derived from where the guest is staying, and a quote that leaves
    without it puts the driver at the wrong door.
  */
  const guardSend = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasPickupAnswer(active)) return;

    event.preventDefault();
    setAttempted(true);

    const field = document.getElementById(PICKUP_FIELD_ID);
    field?.scrollIntoView({ behavior: "smooth", block: "center" });
    // The scroll is already running, so focus must not start a second one.
    field?.focus({ preventScroll: true });
  };

  const chosen = packageById(active.packageId);
  const availableAddOns = chosen ? addOnsForPackage(chosen) : [];
  const adults = active.pax - active.freeChildren;
  const activeTier = chosen ? resolveTier(adults, chosen.tiers) : null;

  // Step three's hint promises the price falls as you add people, which is a
  // lie on the open trip and precisely the lie that made a solo guest assume
  // the cheap rate was not for them. The flat packages get their own line.
  const paxHint =
    chosen && isFlatRate(chosen.tiers)
      ? dict.booking.stepPaxHintFlat
      : dict.booking.stepPaxHint;

  // Priced once, here, and handed to both the sticky receipt and the phone bar.
  const view = viewQuote(quote(active), currency, usdRate);
  const message = buildWhatsAppMessage(active, view, dict, locale, currency);

  /*
    Step two is split by boat, and the tab is read off the chosen package
    rather than kept in a state beside it. Two sources of truth here would let
    the list show one boat while the summary priced the other, which is the
    confusion the split was meant to end.
  */
  const boat: BoatType = chosen?.boat ?? "sharing";
  const shownPackages = packagesForBoat(boat);

  const chooseBoat = (next: BoatType) => {
    if (next === boat) return;
    // Switching boat takes that boat's first trip with it, so the answer on
    // the step always names something the reader can see on the screen.
    const first = packagesForBoat(next)[0];
    if (first) setPackage(first.id);
  };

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
    once, and spelling all of them out turned its chip into a four line balloon
    the moment a guest ticked more than one. The names are already on the rows
    directly underneath it, ticked, and each is priced out by name in the
    receipt alongside, so the chip only has to carry how many.
  */
  const addOnAnswer =
    active.addOnIds.length > 0
      ? `${active.addOnIds.length} ${dict.booking.chosenCount}`
      : undefined;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-14">
      <ol className="flex min-w-0 flex-col gap-5">
        <BookingStep
          step={1}
          stepLabel={dict.booking.stepLabel}
          optionalLabel={dict.booking.optional}
          title={dict.booking.stepPickup}
          hint={dict.booking.stepPickupHint}
          answer={pickupAnswer}
          done={hasPickupAnswer(active)}
        >
          <PickupPicker
            dict={dict}
            fieldId={PICKUP_FIELD_ID}
            error={pickupError}
            withMode
          />
        </BookingStep>

        <BookingStep
          step={2}
          stepLabel={dict.booking.stepLabel}
          optionalLabel={dict.booking.optional}
          title={dict.booking.stepPackage}
          hint={dict.booking.stepPackageHint}
          answer={packageAnswer}
          done={Boolean(chosen)}
        >
          <SegmentedToggle<BoatType>
            label={dict.packages.boatFilterLabel}
            value={boat}
            onChange={chooseBoat}
            options={[
              { value: "sharing", label: dict.packages.sharingTab, icon: "Users" },
              { value: "private", label: dict.packages.privateTab, icon: "Anchor" },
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
        </BookingStep>

        <BookingStep
          step={3}
          stepLabel={dict.booking.stepLabel}
          optionalLabel={dict.booking.optional}
          title={dict.booking.stepPax}
          hint={paxHint}
          answer={partyAnswer}
          done
        >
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
        </BookingStep>

        <BookingStep
          step={4}
          stepLabel={dict.booking.stepLabel}
          optionalLabel={dict.booking.optional}
          title={dict.booking.stepAddOns}
          hint={dict.booking.stepAddOnsHint}
          answer={addOnAnswer}
          optional
          done={active.addOnIds.length > 0}
        >
          {availableAddOns.length === 0 ? (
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
          )}
        </BookingStep>
      </ol>

      {/*
        The receipt is hidden on a phone, where a sticky panel would eat the
        screen the steps need. The bar at the foot of the window carries the
        same total and the same action instead.
      */}
      <div className="hidden min-w-0 lg:block">
        <QuoteSummary
          view={view}
          message={message}
          dict={dict}
          locale={locale}
          currency={currency}
          onSend={guardSend}
        />
      </div>

      <div className="sticky bottom-0 z-30 -mx-5 mt-2 border-t border-line-dark bg-abyss px-5 py-3.5 text-foam sm:-mx-8 sm:px-8 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <span className="flex flex-col">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foam/55">
              {dict.booking.total}
            </span>
            <span className="font-display text-[1.5rem] leading-tight tabular-nums">
              {formatUnits(view.displayTotal, currency)}
            </span>
          </span>
          <ActionLink
            href={whatsAppLink(message)}
            variant="onPhoto"
            external
            mark={<WhatsAppGlyph size={17} />}
            onClick={guardSend}
          >
            {dict.footer.whatsapp}
          </ActionLink>
        </div>
      </div>
    </div>
  );
}
