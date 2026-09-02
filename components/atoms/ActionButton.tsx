"use client";

import { Glyph, type GlyphName } from "./Glyph";
import { IconDisc } from "./IconDisc";
import {
  actionClass,
  type ActionSize,
  type ActionVariant,
} from "./actionStyles";

type ActionButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  children: React.ReactNode;
  variant?: ActionVariant;
  size?: ActionSize;
  icon?: GlyphName;
};

export function ActionButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  type = "button",
  ...props
}: ActionButtonProps) {
  const hasDisc = Boolean(icon) && size === "lg";

  return (
    <button
      type={type}
      className={actionClass(variant, size, className, hasDisc)}
      {...props}
    >
      <span>{children}</span>
      {icon ? (
        hasDisc ? (
          <IconDisc tone={variant === "primary" ? "onAccent" : "onLight"}>
            <Glyph name={icon} size={17} />
          </IconDisc>
        ) : (
          <Glyph name={icon} size={16} />
        )
      ) : null}
    </button>
  );
}
