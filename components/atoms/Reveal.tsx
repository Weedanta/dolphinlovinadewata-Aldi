"use client";

import { m, type Variants } from "motion/react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: React.ReactNode;
  /** Staggers a group. Each step is one beat behind the last. */
  order?: number;
  /** Which edge the element drifts in from. */
  from?: "below" | "left" | "right";
  as?: "div" | "li" | "section" | "article" | "header";
  className?: string;
};

/*
  The right offset has to stay under the phone gutter, which is 20px. An element
  parked further right than that hangs off the edge of the screen until it is
  revealed, and the whole page can be dragged sideways. The left has no such
  limit, because nothing off the left edge can be scrolled to.
*/
const offsets = {
  below: { y: 28, x: 0 },
  left: { y: 0, x: -28 },
  right: { y: 0, x: 16 },
};

/**
 * Scroll entry.
 *
 * Everything on the site enters the same way: a short drift with a spring that
 * settles rather than eases, so the page feels like it has weight instead of
 * fading in like a slideshow. It fires once, and only transform and opacity
 * move, so nothing here can cause a layout pass.
 *
 * Framer reads the reduced motion preference itself, so a visitor who has
 * asked for stillness gets the finished state immediately. The js-anim class
 * is the other half of that: it is what the noscript rule in the layout uses
 * to reveal everything if the script never runs at all.
 */
export function Reveal({
  children,
  order = 0,
  from = "below",
  as = "div",
  className,
}: RevealProps) {
  const Component = m[as];
  const offset = offsets[from];

  const variants: Variants = {
    hidden: { opacity: 0, ...offset },
    shown: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20,
        mass: 0.9,
        delay: order * 0.09,
      },
    },
  };

  return (
    <Component
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      variants={variants}
      className={cn("js-anim", className)}
    >
      {children}
    </Component>
  );
}
