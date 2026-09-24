import { Glyph, type GlyphName } from "@/components/atoms/Glyph";

/**
 * A short fact about the operation, laid out sideways: a round icon on the
 * left and a title with one line of detail beside it. Used in the row of three
 * under the About story.
 */
export function FeatureTile({
  icon,
  title,
  body,
}: {
  icon: GlyphName;
  title: string;
  body: string;
}) {
  return (
    <div className="flex h-full items-start gap-5 rounded-[var(--radius-soft)] bg-white p-6 text-ink shadow-float transition-[translate,box-shadow] duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 hover:shadow-raise sm:p-7">
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-tide/10 text-tide">
        <Glyph name={icon} size={24} />
      </span>
      <span className="flex flex-col gap-1.5 pt-1">
        <h3 className="font-display text-[1.2rem] leading-snug">{title}</h3>
        <p className="text-[14px] leading-relaxed text-ink-soft">{body}</p>
      </span>
    </div>
  );
}
