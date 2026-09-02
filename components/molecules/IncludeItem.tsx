import { Glyph } from "@/components/atoms/Glyph";

export function IncludeItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <Glyph name="Check" size={16} className="mt-1 opacity-60" />
      <span className="opacity-85">{children}</span>
    </li>
  );
}
