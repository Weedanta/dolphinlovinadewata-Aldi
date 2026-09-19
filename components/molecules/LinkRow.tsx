import Link from "next/link";
import { Glyph, type GlyphName } from "@/components/atoms/Glyph";
import { Stack } from "@/components/atoms/Stack";
import { cn } from "@/lib/cn";

export type LinkRowTheme =
  | "whatsapp"
  | "booking"
  | "packages"
  | "gallery"
  | "maps"
  | "instagram"
  | "tiktok"
  | "google"
  | "default";

const themeStyles: Record<LinkRowTheme, { badge: string; icon: string }> = {
  whatsapp: {
    badge: "bg-emerald-500/12 group-hover:bg-emerald-500/25",
    icon: "text-[#25D366]",
  },
  booking: {
    badge: "bg-amber-500/12 group-hover:bg-amber-500/25",
    icon: "text-amber-500 group-hover:text-amber-400",
  },
  packages: {
    badge: "bg-sky-500/12 group-hover:bg-sky-500/25",
    icon: "text-sky-500 group-hover:text-sky-400",
  },
  gallery: {
    badge: "bg-violet-500/12 group-hover:bg-violet-500/25",
    icon: "text-violet-500 group-hover:text-violet-400",
  },
  maps: {
    badge: "bg-blue-500/12 group-hover:bg-blue-500/25",
    icon: "text-white group-hover:text-white",
  },
  instagram: {
    badge: "bg-pink-500/12 group-hover:bg-pink-500/25",
    icon: "",
  },
  tiktok: {
    badge: "bg-cyan-500/12 group-hover:bg-cyan-500/25",
    icon: "",
  },
  google: {
    badge: "bg-blue-500/12 group-hover:bg-blue-500/25",
    icon: "",
  },
  default: {
    badge: "bg-ink/[0.06] group-hover:bg-foam/15",
    icon: "",
  },
};

const iconThemeFallbacks: Partial<Record<GlyphName, LinkRowTheme>> = {
  Sunrise: "booking",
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
}: LinkRowProps) {
  const resolvedTheme =
    theme ?? (icon ? iconThemeFallbacks[icon] : undefined) ?? "default";
  const styles = themeStyles[resolvedTheme];

  const inner = (
    <>
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-700",
          styles.badge,
        )}
      >
        {mark ??
          (icon ? (
            <Glyph
              name={icon}
              size={19}
              className={cn("transition-colors duration-700", styles.icon)}
            />
          ) : null)}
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
