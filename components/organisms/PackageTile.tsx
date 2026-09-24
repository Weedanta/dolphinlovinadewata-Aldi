"use client";

import { useState } from "react";
import { ActionButton } from "@/components/atoms/ActionButton";
import { Cluster } from "@/components/atoms/Cluster";
import { Glyph } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { Stack } from "@/components/atoms/Stack";
import { Surface } from "@/components/atoms/Surface";
import { PackagePhoto } from "@/components/molecules/PackagePhoto";
import { PackageDetailDialog } from "@/components/organisms/PackageDetailDialog";
import type { Currency, Locale, TourPackage } from "@/content/types";
import { pickText } from "@/lib/catalog/text";
import { formatDuration } from "@/lib/currency";
import type { Dictionary } from "@/lib/i18n";
import { isFlatRate, lowestRate } from "@/lib/pricing";

/**
 * A package at a glance: its photo, name, two or three ticked points, the
 * lowest price, and a button that opens the full detail. Five of these sit in
 * a row, so the price bands and the include list live in the dialog instead.
 *
 * The points are written by the operator in the admin panel. A package saved
 * before that field existed falls back to the first two lines it includes.
 */
export function PackageTile({
  pkg,
  dict,
  locale,
  currency,
}: {
  pkg: TourPackage;
  dict: Dictionary;
  locale: Locale;
  currency: Currency;
}) {
  const [open, setOpen] = useState(false);
  const name = pickText(pkg.name, locale);
  const boat = pkg.boat === "sharing" ? dict.packages.sharingTab : dict.packages.privateTab;
  const flat = isFlatRate(pkg.tiers);
  const points = (pkg.highlights.length > 0 ? pkg.highlights : pkg.includes.slice(0, 2)).map(
    (item) => pickText(item, locale),
  );
  points.push(`${dict.packages.duration}: ${formatDuration(pkg.durationMinutes, locale, pkg.durationMaxMinutes)}`);

  return (
    <>
      <Surface
        as="article"
        tone="paper"
        padding="none"
        interactive
        className="flex h-full flex-col p-2.5 shadow-float"
      >
        {pkg.photoUrl ? (
          <PackagePhoto src={pkg.photoUrl} alt={`${name}, ${boat}`} ratio="tile" />
        ) : (
          <span className="flex aspect-16/11 items-center justify-center rounded-[var(--radius-soft)] bg-abyss text-shallow">
            <Glyph name="Sailboat" size={40} />
          </span>
        )}

        <Stack gap="md" className="flex-1 px-2.5 pb-2.5 pt-5">
          <Stack gap="xs">
            <h3 className="font-display text-[1.2rem] leading-[1.15] text-balance">{name}</h3>
            <p className="line-clamp-3 text-[13.5px] leading-relaxed text-ink-soft">
              {pickText(pkg.blurb, locale)}
            </p>
          </Stack>

          <Stack gap="xs" as="ul">
            {points.map((point, index) => (
              <li key={`${index}-${point}`} className="flex items-start gap-2 text-[13px]">
                <span className="mt-px flex size-4.5 shrink-0 items-center justify-center rounded-full bg-tide/12 text-tide">
                  <Glyph name="Check" size={12} />
                </span>
                <span className="opacity-85">{point}</span>
              </li>
            ))}
          </Stack>

          <Stack gap="xs" className="mt-auto border-t-2 border-line pt-4">
            <span className="text-xs text-ink-soft">
              {flat ? dict.packages.flatRate : dict.packages.from}
            </span>
            <Cluster gap="xs" align="baseline">
              <Price
                amountIdr={lowestRate(pkg.tiers)}
                currency={currency}
                size="sm"
                className="font-bold text-tide"
              />
              <span className="text-xs text-ink-soft">{dict.packages.perPerson}</span>
            </Cluster>
          </Stack>

          <ActionButton
            variant="primary"
            size="sm"
            icon="ArrowRight"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="w-full"
          >
            {dict.packages.details}
          </ActionButton>
        </Stack>
      </Surface>

      <PackageDetailDialog
        pkg={pkg}
        dict={dict}
        locale={locale}
        currency={currency}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
