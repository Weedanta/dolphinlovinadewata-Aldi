import { Glyph } from "@/components/atoms/Glyph";

/** One line of a ticked list: a filled disc carrying a check, then the text. */
export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 text-[15px] text-ink">
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-tide text-white">
        <Glyph name="Check" size={14} />
      </span>
      {children}
    </li>
  );
}
