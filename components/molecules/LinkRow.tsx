import Link from "next/link";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Stack } from "@/components/atoms/Stack";
import { cn } from "@/lib/cn";

type LinkRowProps = {
  href: string;
  title: string;
  subtitle: string;
  icon?: GlyphName;
  /** Brand marks are drawn by hand, so they arrive as a node instead of a name. */
  mark?: React.ReactNode;
  external?: boolean;
};

/**
 * One row of the link hub. The whole row is the target, and it clears the 44px
 * minimum by a wide margin because this page is used almost entirely on phones.
 *
 * The card is a solid paper face with a shadow under it, never a translucent
 * wash of whatever is behind. Both grounds it sits on are dark, the link hub's
 * photograph and the 404's deep water, and a wash over either would take the
 * blue up into the label and lose the contrast the copy needs.
 */
export function LinkRow({
  href,
  title,
  subtitle,
  icon,
  mark,
  external,
}: LinkRowProps) {
  const inner = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink/[0.06] transition-colors duration-700 group-hover:bg-foam/15">
        {mark ?? (icon ? <Glyph name={icon} size={19} /> : null)}
      </span>
      <Stack gap="none" className="min-w-0 flex-1">
        <span className="font-display text-[1.15rem] leading-snug">
          {title}
        </span>
        <span className="text-sm opacity-60">{subtitle}</span>
      </Stack>
      <Glyph
        name={external ? "ArrowUpRight" : "ArrowRight"}
        size={18}
        className="opacity-40 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:opacity-70"
      />
    </>
  );

  const classes = cn(
    "group flex w-full items-center gap-4 rounded-[var(--radius-soft)] bg-foam px-5 py-4 text-ink shadow-lift",
    "transition-[transform,box-shadow,background-color,color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
    "hover:-translate-y-1 hover:bg-abyss hover:text-foam hover:shadow-raise active:scale-[0.99]",
  );

  return (
    <li>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {inner}
        </a>
      ) : (
        <Link href={href} className={classes}>
          {inner}
        </Link>
      )}
    </li>
  );
}
