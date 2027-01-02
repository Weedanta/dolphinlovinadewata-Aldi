import Link from "next/link";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Stack } from "@/components/atoms/Stack";
import { cn } from "@/lib/cn";

export type LinkRowTheme =
  | "whatsapp"
  | "booking"
  | "packages"
  | "stay"
  | "gallery"
  | "maps"
  | "instagram"
  | "tiktok"
  | "google"
  | "default";

const themeStyles: Record<LinkRowTheme, { badge: string; icon: string }> = {
  whatsapp: { badge: "bg-emerald-500 text-white", icon: "" },
  booking: { badge: "bg-amber-500/15", icon: "text-amber-600" },
  packages: { badge: "bg-sky-500/15", icon: "text-sky-600" },
  stay: { badge: "bg-tide/10", icon: "text-tide" },
  gallery: { badge: "bg-violet-500/15", icon: "text-violet-600" },
  maps: { badge: "bg-ink/[0.06]", icon: "" },
  instagram: { badge: "bg-pink-500/15", icon: "" },
  tiktok: { badge: "bg-cyan-500/15", icon: "" },
  google: { badge: "bg-ink/[0.06]", icon: "" },
  default: { badge: "bg-ink/[0.06]", icon: "" },
};

const iconThemeFallbacks: Partial<Record<GlyphName, LinkRowTheme>> = {
  Calendar: "booking",
  Sunrise: "booking",
  Globe: "packages",
  Sailboat: "packages",
  Camera: "gallery",
  MapPin: "maps",
};

type LinkRowProps = {
  href: string;
  title: string;
  subtitle: string;
  icon?: GlyphName;
  /** Brand marks are drawn by hand, so they arrive as a node instead of a name. */
  mark?: React.ReactNode;
  external?: boolean;
  theme?: LinkRowTheme;
  /** A short tag beside the title, such as "Recommended" on the first row. */
  tag?: string;
  /** Tints the card itself, for the one row the hub most wants tapped. */
  highlight?: boolean;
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
  theme,
  tag,
  highlight,
}: LinkRowProps) {
  const resolvedTheme =
    theme ?? (icon ? iconThemeFallbacks[icon] : undefined) ?? "default";
  const styles = themeStyles[resolvedTheme];

  const inner = (
    <>
      <span
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-full",
          styles.badge,
        )}
      >
        {mark ??
          (icon ? (
            <Glyph name={icon} size={21} className={styles.icon} />
          ) : null)}
      </span>
      <Stack gap="none" className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-display text-[1.05rem] leading-snug">
            {title}
          </span>
          {tag ? (
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.7rem] font-semibold text-emerald-700 group-hover:text-emerald-300">
              {tag}
            </span>
          ) : null}
        </span>
        <span className="text-sm opacity-65">{subtitle}</span>
      </Stack>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink/[0.06] transition-colors duration-700 group-hover:bg-foam/15">
        <Glyph
          name="ArrowRight"
          size={17}
          className="transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5"
        />
      </span>
    </>
  );

  const classes = cn(
    "group flex w-full items-center gap-4 rounded-[var(--radius-soft)] px-4 py-3.5 text-ink shadow-lift",
    highlight ? "bg-emerald-50" : "bg-foam",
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
