import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

/**
 * A facility, as a card rather than a line of text under an icon.
 *
 * The previous treatment was a hairline rule with a heading and a paragraph
 * hanging off it, repeated across a row. It read as a table of contents, not
 * as a list of things you get. Here each item is an object: a filled disc
 * carrying the icon, and a card that answers the pointer.
 *
 * The hover is one gesture told in three beats rather than a lift on its own,
 * which is what made the row feel inert:
 *
 *   1. A tide floods the card. A circle of colour sits behind the content with
 *      its centre pinned to the middle of the icon disc, and grows from
 *      nothing to cover the whole card. The water comes from the icon, so the
 *      icon reads as the source of the thing rather than as decoration parked
 *      in the corner.
 *   2. The disc inverts and tips. It swaps to the darkest colour it can hold
 *      against the new ground and rotates a few degrees, so it stays the
 *      anchor of the card once everything around it has changed colour.
 *   3. A rule wipes in along the foot, a beat later, and closes the card off.
 *
 * Only `scale`, `rotate`, `opacity` and colour are animated, never a width or
 * a position, so none of it can reflow the text mid-play. The circle is sized
 * in percentages of the card and clipped by `overflow-hidden`, which means the
 * same class list works for the three-up light grid and the narrower four-up
 * dark one without either being measured.
 *
 * `isolate` puts the card at the root of its own stacking context so the
 * flood, on a negative z-index, paints over the card's own background but
 * still under every word.
 */
export function FacilityCard({
  icon,
  title,
  body,
  tone = "light",
}: {
  icon: GlyphName;
  title: string;
  body: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "group relative isolate flex h-full flex-col gap-5 overflow-hidden rounded-[var(--radius-shell)] p-7",
        "transition-[translate,box-shadow] duration-500 ease-[var(--ease-spring)]",
        "hover:-translate-y-1.5 hover:shadow-raise",
        dark ? "bg-abyss-soft text-foam" : "bg-white text-ink shadow-float",
      )}
    >
      {/*
        The flood. Anchored at 3.125rem from each edge, which is the centre of
        the tile below: 1.75rem of card padding plus half of the 2.75rem tile.
        240% of the card's width is wide enough that the circle still clears
        the far corner from that off-centre origin.
      */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-[3.125rem] top-[3.125rem] -z-10 aspect-square w-[240%]",
          "-translate-x-1/2 -translate-y-1/2 scale-0 rounded-full opacity-0",
          "transition-[scale,opacity] duration-700 ease-[var(--ease-spring)]",
          "group-hover:scale-100 group-hover:opacity-100",
          dark ? "bg-tide-deep" : "bg-shallow-soft",
        )}
      />

      <span
        className={cn(
          "flex size-11 items-center justify-center rounded-xl",
          "transition-[background-color,color,rotate,scale] duration-500 ease-[var(--ease-spring)]",
          "group-hover:-rotate-6 group-hover:scale-110",
          dark
            ? "bg-shallow text-abyss group-hover:bg-foam"
            : "bg-tide text-white group-hover:bg-abyss",
        )}
      >
        <Glyph name={icon} size={21} />
      </span>

      <span className="flex flex-col gap-2">
        <h3 className="font-display text-[1.15rem] leading-snug">{title}</h3>
        <p
          className={cn(
            "text-[14px] leading-relaxed transition-colors duration-500 ease-[var(--ease-spring)]",
            dark
              ? "text-foam/70 group-hover:text-foam/90"
              : "text-ink-soft group-hover:text-ink",
          )}
        >
          {body}
        </p>
      </span>

      {/* The foot rule, a beat behind the flood so the two read as one move. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-7 bottom-0 h-[3px] origin-left scale-x-0 rounded-full",
          "transition-transform delay-100 duration-700 ease-[var(--ease-spring)]",
          "group-hover:scale-x-100",
          dark ? "bg-shallow" : "bg-tide",
        )}
      />
    </div>
  );
}
