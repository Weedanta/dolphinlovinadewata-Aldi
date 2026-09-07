"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * A figure that counts up to itself when it comes into view.
 *
 * Only a whole number is counted. Several of these figures are not numbers at
 * all: "05.45" is a clock time and "0 to 5" is a range, and running either
 * through a counter would print something the operator never said. Anything
 * that is not plain digits is passed straight through.
 *
 * The real value is also what renders on the server, so a reader whose script
 * never arrives sees the figure rather than a zero counting up to nothing.
 */
export function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  const str = typeof value === "string" ? value : String(value ?? "");
  const countable = /^\d+$/.test(str.trim()) && Number(str) > 0;
  const target = Number(str);

  // null means "print the value as given", which is the server state too.
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    if (!countable || !inView) return;

    // A visitor who has asked for less motion still gets the number, it just
    // arrives at once. Running the same animation at zero duration keeps the
    // state change inside the animation callback rather than the effect body.
    const controls = animate(0, target, {
      duration: reduced ? 0 : 1.1,
      ease: [0.32, 0.72, 0, 1],
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [countable, inView, reduced, target]);

  return (
    <span ref={ref} className={className}>
      {shown === null ? value : shown}
    </span>
  );
}
