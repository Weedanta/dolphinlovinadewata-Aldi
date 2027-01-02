"use client";

import { CheckRow } from "@/components/molecules/CheckRow";
import { StayCheckInChoice } from "@/components/molecules/StayCheckInChoice";
import { stayAddOnPhoto } from "@/content/stay";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/lib/i18n";
import type { StayCheckIn } from "@/lib/pricing";
import { cn } from "@/lib/cn";

/**
 * A room, offered beside the priced add-ons. The client quotes it in the chat,
 * so the price column says where the answer comes from instead of a figure.
 *
 * Ticking it opens on the night before, which is the reason to sleep here at
 * all: the trip meets at 05.45.
 */
export function StayRow({
  dict,
  locale,
  value,
  onChange,
  tripDate,
  hasPickup,
}: {
  dict: Dictionary;
  locale: Locale;
  value: StayCheckIn | null;
  onChange: (value: StayCheckIn | null) => void;
  tripDate: string | null;
  /** A pickup area is chosen, which a guest sleeping here may not need. */
  hasPickup: boolean;
}) {
  const s = dict.stay;
  const on = value !== null;

  return (
    <CheckRow
      on={on}
      onToggle={() => onChange(on ? null : "before")}
      title={s.addOnTitle}
      blurb={s.addOnBlurb}
      photoUrl={stayAddOnPhoto}
      icon="BedDouble"
      price={
        <span className="flex flex-col sm:items-end">
          <span className="font-display text-[1.05rem] font-bold leading-tight">{s.addOnPrice}</span>
          <span className={cn("text-[12px]", on ? "text-foam/75" : "text-ink-soft")}>
            {s.addOnPriceVia}
          </span>
        </span>
      }
      below={
        value ? (
          <StayCheckInChoice
            dict={dict}
            locale={locale}
            value={value}
            onChange={onChange}
            tripDate={tripDate}
            note={hasPickup && value === "before" ? s.addOnPickupNote : undefined}
          />
        ) : null
      }
    />
  );
}
