import { Glyph } from "@/components/atoms/Glyph";

/**
 * The message under a field that has not been answered yet.
 *
 * There is no red on this site. The palette is four colours and the filled one
 * means "act", so borrowing a fifth hue for one message would break the only
 * rule the colour system has. An error is carried instead by the three things
 * that actually work for everyone: a solid deep water chip that is unlike any
 * other panel on a paper section, a warning glyph, and a sentence saying what
 * to do. Colour was never allowed to be the only signal in any case.
 *
 * `role="alert"` means the sentence is read the moment it appears, which is the
 * point: the reader has just pressed a button that did nothing visible.
 */
export function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p
      id={id}
      role="alert"
      className="flex items-start gap-2.5 rounded-[var(--radius-soft)] bg-abyss px-4 py-3
        text-[14px] leading-snug text-foam"
    >
      <Glyph name="TriangleAlert" size={17} className="mt-0.5 text-shallow" />
      <span>{children}</span>
    </p>
  );
}
