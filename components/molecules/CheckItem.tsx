import { Glyph } from "@/components/atoms/Glyph";
import { cn } from "@/lib/cn";

/** One line of a ticked list: a filled disc carrying a check, then the text. */
export function CheckItem({
  children,
  onDark = false,
}: {
  children: React.ReactNode;
  onDark?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 text-[15px]",
        onDark ? "text-foam" : "text-ink",
      )}
    >
      <span
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full",
          onDark ? "bg-shallow text-abyss" : "bg-tide text-white",
        )}
      >
        <Glyph name="Check" size={14} />
      </span>
      {children}
    </li>
  );
}
