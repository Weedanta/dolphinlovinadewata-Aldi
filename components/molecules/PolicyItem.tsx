import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

/**
 * One thing worth knowing before booking, as a card.
 *
 * This used to be a heading and a paragraph hanging under a hairline rule,
 * four across. Four columns of loose text with nothing holding them read as an
 * afterthought, which is the opposite of what these four sentences are: they
 * are the terms of the trip. Each one now sits on its own white plate, led by
 * a round icon, so the row reads as a short contract. The plate and the icon
 * disc are the same as `<FactCard>`'s, per the client's mockup of the two rows.
 */
export function PolicyItem({
  icon,
  title,
  body,
  className,
}: {
  icon: GlyphName;
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <li
      className={cn(
        "group relative flex h-full flex-col gap-2 overflow-hidden rounded-[var(--radius-shell)] bg-white p-7 shadow-float",
        "transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
        "hover:-translate-y-1.5 hover:shadow-raise",
        className,
      )}
    >
      <span className="mb-3 flex size-14 items-center justify-center rounded-full bg-mist text-tide">
        <Glyph name={icon} size={26} />
      </span>
      <h3 className="font-display text-[1.2rem] leading-snug">{title}</h3>
      <p className="text-[15px] leading-relaxed text-ink-soft">{body}</p>
    </li>
  );
}
