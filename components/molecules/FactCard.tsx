import { CountUp } from "@/components/atoms/CountUp";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";

/**
 * One fixed fact: a round icon on the left, then the label, the figure that
 * answers it, and one line under the figure saying what it rests on.
 *
 * The label leads and the figure answers it, so a card can be read straight
 * down without holding a bare number in mind first. A whole number still
 * counts up as it arrives through `<CountUp>`; anything else prints verbatim.
 *
 * A clock figure keeps its meridiem, per the client, but set smaller than the
 * digits, the same way `<TimeStamp>` does it, so "05.45 AM" stays on one line
 * in the narrow middle breakpoint.
 */
export function FactCard({
  icon,
  label,
  value,
  note,
}: {
  icon: GlyphName;
  label: string;
  value: string;
  note: string;
}) {
  const clock = /^(\d{1,2}[.:]\d{2})\s?(AM|PM)$/.exec(value);

  /*
    The figure is sized from the width of its own column, not the viewport.
    At the two-up breakpoint a card is barely 270px wide, and a viewport-sized
    "10 People" broke across two lines there. `21cqi` keeps the longest figure
    on one line at that width and reaches the 3rem ceiling in the three-up row.
  */
  const figure = "font-display whitespace-nowrap text-[min(3rem,21cqi)] leading-none tabular-nums";

  return (
    <div className="flex h-full items-start gap-4 rounded-[var(--radius-soft)] bg-white p-6 text-ink shadow-float sm:gap-5 sm:p-7">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mist text-tide">
        <Glyph name={icon} size={26} />
      </span>
      <span className="@container flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-[15px] font-semibold leading-snug">{label}</span>
        {clock ? (
          <span className={figure}>
            {clock[1]}
            <span className="ml-1 text-[0.42em] tracking-normal"> {clock[2]}</span>
          </span>
        ) : (
          <CountUp value={value} className={figure} />
        )}
        <span className="text-[13.5px] leading-snug text-ink-soft">{note}</span>
      </span>
    </div>
  );
}
