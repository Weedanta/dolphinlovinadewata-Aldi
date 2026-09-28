"use client";

import { LazyMotion } from "motion/react";

const loadFeatures = () =>
  import("@/lib/motionFeatures").then((module) => module.default);

/**
 * Framer Motion, loaded in two halves.
 *
 * Every animated element on the public site is an `m` component, which is only
 * a thin shell: the animation engine behind it arrives as a separate chunk once
 * the page has hydrated. Importing the full `motion` component put roughly
 * 130 KB of script in front of hydration on every route, and on a throttled
 * phone that was the largest share of Lighthouse's Total Blocking Time.
 *
 * Nothing above the fold waits on the engine. The hero copy and the inner page
 * titles are painted settled from the server; what the engine drives is the
 * scroll entrances further down, which have had the time to load by then.
 *
 * `strict` makes a stray `motion.div` under this tree throw in development,
 * so the full bundle cannot creep back in unnoticed.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
