import Link from "next/link";
import { Glyph, type GlyphName } from "./Glyph";
import { IconDisc } from "./IconDisc";
import {
  actionClass,
  type ActionSize,
  type ActionVariant,
} from "./actionStyles";

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: ActionVariant;
  size?: ActionSize;
  external?: boolean;
  /** Trailing glyph, drawn inside its own disc at the button's right edge. */
  icon?: GlyphName;
  /** A leading brand mark, for actions that belong to another service. */
  mark?: React.ReactNode;
  /**
   * Used where following the link also has to dismiss a panel, or where the
   * caller has to be able to stop the navigation: the booking flow blocks its
   * own WhatsApp hand-off until the pickup area has been answered.
   */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
};

const discTone = (variant: ActionVariant) =>
  variant === "primary"
    ? "onAccent"
    : variant === "onDark"
      ? "onDark"
      : "onLight";

export function ActionLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  icon,
  mark,
  onClick,
  className,
}: ActionLinkProps) {
  const hasDisc = Boolean(icon) && size === "lg";
  const classes = actionClass(variant, size, className, hasDisc);

  const inner = (
    <>
      {mark}
      <span>{children}</span>
      {icon ? (
        hasDisc ? (
          <IconDisc tone={discTone(variant)}>
            <Glyph name={icon} size={17} />
          </IconDisc>
        ) : (
          <Glyph
            name={icon}
            size={16}
            className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5"
          />
        )
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {inner}
    </Link>
  );
}
