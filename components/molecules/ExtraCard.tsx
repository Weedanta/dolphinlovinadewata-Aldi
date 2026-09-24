"use client";

import Image from "next/image";
import Link from "next/link";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Price } from "@/components/atoms/Price";
import { usePreferences } from "@/components/providers/PreferencesProvider";

/**
 * One extra on the packages page: a hotel pickup or an add-on. A photo when the
 * operator uploaded one, otherwise its icon on a tinted disc, then the name,
 * one line about it, the lowest price with its unit, and a way to book it.
 *
 * A null price prints `freeLabel` instead, which is how the pickup card says
 * that the nearby areas cost nothing.
 */
export function ExtraCard({
  title,
  blurb,
  photoUrl,
  icon,
  fromLabel,
  amountIdr,
  unit,
  freeLabel,
  note,
  href,
  actionLabel,
}: {
  title: string;
  blurb: string;
  photoUrl: string | null;
  icon: GlyphName;
  fromLabel: string;
  amountIdr: number | null;
  unit: string;
  freeLabel?: string;
  note?: string;
  href: string;
  actionLabel: string;
}) {
  const { currency } = usePreferences();

  return (
    <li className="flex h-full gap-4 rounded-[var(--radius-soft)] bg-white p-4 shadow-float sm:p-5">
      {photoUrl ? (
        <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-abyss sm:size-24">
          <Image src={photoUrl} alt="" fill sizes="96px" className="object-cover" />
        </span>
      ) : (
        <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-shallow-soft text-tide sm:size-18">
          <Glyph name={icon} size={28} />
        </span>
      )}

      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="font-display text-[1.05rem] leading-snug">{title}</span>
        <span className="text-[13.5px] leading-relaxed text-ink-soft">{blurb}</span>

        <span className="mt-auto flex items-end justify-between gap-3 pt-3">
          <span className="flex flex-col">
            {amountIdr === null ? (
              <span className="text-[15px] font-bold text-tide">{freeLabel}</span>
            ) : (
              <>
                <span className="text-xs text-ink-soft">{fromLabel}</span>
                <span className="inline-flex items-baseline gap-1">
                  <Price amountIdr={amountIdr} currency={currency} size="sm" className="font-bold text-tide" />
                  <span className="text-xs text-ink-soft">{unit}</span>
                </span>
              </>
            )}
            {note ? <span className="pt-1 text-[11.5px] text-ink-soft/80">{note}</span> : null}
          </span>

          <Link
            href={href}
            aria-label={actionLabel}
            className="group flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-line text-tide transition-colors duration-300 hover:border-tide hover:bg-tide hover:text-white"
          >
            <Glyph
              name="ArrowRight"
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </span>
      </span>
    </li>
  );
}
