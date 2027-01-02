"use client";

import Image from "next/image";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

/**
 * One extra the guest can tick: a box, a picture, the words, and the price in a
 * column of its own. On a phone that column folds under the words instead of
 * squeezing them. Buttons inside `children` keep their own clicks.
 */
export function CheckRow({
  on,
  onToggle,
  title,
  blurb,
  photoUrl,
  icon,
  price,
  children,
  below,
}: {
  on: boolean;
  onToggle: () => void;
  title: string;
  blurb: string;
  /** The icon stands in when there is no photo. */
  photoUrl: string | null;
  icon: GlyphName;
  price: React.ReactNode;
  children?: React.ReactNode;
  /** A follow-up question, full width under the row and outside the checkbox. */
  below?: React.ReactNode;
}) {
  return (
    <li
      className={cn(
        "rounded-[var(--radius-soft)]",
        "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        on
          ? "bg-abyss text-foam shadow-lift"
          : "bg-foam-warm text-ink hover:-translate-y-0.5 hover:bg-line",
      )}
    >
      <div
        role="checkbox"
        aria-checked={on}
        tabIndex={0}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          onToggle();
        }}
        onKeyDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            onToggle();
          }
        }}
        className="flex cursor-pointer items-center gap-3 rounded-[var(--radius-soft)] p-3 sm:gap-4 sm:p-3.5"
      >
        <span
          aria-hidden
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-md border-2",
            on ? "border-shallow bg-shallow text-abyss" : "border-line bg-white text-transparent",
          )}
        >
          <Glyph name="Check" size={15} />
        </span>

        <span className="relative aspect-4/3 w-20 shrink-0 overflow-hidden rounded-xl bg-white sm:w-28">
          {photoUrl ? (
            <Image src={photoUrl} alt="" fill sizes="112px" className="object-cover" />
          ) : (
            <span aria-hidden className="absolute inset-0 flex items-center justify-center text-tide">
              <Glyph name={icon} size={26} />
            </span>
          )}
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-display text-[1.02rem] font-bold leading-snug">{title}</span>
          <span className={cn("text-[13.5px] leading-relaxed", on ? "text-foam/75" : "text-ink-soft")}>
            {blurb}
          </span>
          {children}
          <span className="mt-1 sm:hidden">{price}</span>
        </span>

        <span
          className={cn(
            "hidden w-32 shrink-0 self-stretch items-center justify-end border-l pl-4 sm:flex",
            on ? "border-line-dark" : "border-line",
          )}
        >
          {price}
        </span>
      </div>
      {below}
    </li>
  );
}
