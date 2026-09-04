import { Glyph } from "@/components/atoms/Glyph";

/**
 * One line of what a package already covers.
 *
 * The tick is tide rather than ink at a fraction of an alpha. A faded ink tick
 * carried no colour at all, which is what left a card of eight of them reading
 * as a grey list, and a mark the reader has to squint at is doing none of the
 * work a mark is for.
 *
 * Tide and not aqua, even though aqua is the site's tick colour: aqua is the
 * mark that has to carry on deep water, and this list only ever sits on the
 * white of a package card, where aqua measures 2.5:1 and reads as the pastel
 * the palette was rebuilt to get away from. Tide is 5.1:1 on the same ground.
 */
export function IncludeItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <Glyph name="Check" size={16} className="mt-1 text-tide" />
      <span className="opacity-85">{children}</span>
    </li>
  );
}
