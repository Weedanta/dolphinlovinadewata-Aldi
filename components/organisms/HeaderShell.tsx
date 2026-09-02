"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

/**
 * The rail itself.
 *
 * It is a solid plate of paper colour, not a pane of frosted glass with a
 * white edge around it, because the rail now floats over a full bleed
 * photograph on the home page and a translucent bar over a photograph is
 * unreadable. Once the page has moved it goes fully opaque and takes a deeper
 * shadow, so it reads as having lifted off the content rather than having been
 * pinned there all along.
 *
 * Only colour and shadow change. An earlier version also animated the rail
 * narrower on scroll, which looked good for about a frame and then rewrapped
 * the navigation labels every time it played, because width is a layout
 * property and the labels are laid out inside it.
 *
 * The scroll value is sampled through a motion value, so the subscription
 * lives outside React and no scroll frame causes a render. Only the boolean
 * crossing the threshold does.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const [lifted, setLifted] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    const next = value > 32;
    setLifted((was) => (was === next ? was : next));
  });

  return (
    <motion.div
      initial={{ y: -24, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        backgroundColor: lifted ? "rgb(245,242,234)" : "rgba(245,242,234,0.92)",
      }}
      transition={{
        y: { type: "spring", stiffness: 260, damping: 30 },
        opacity: { duration: 0.5 },
        backgroundColor: { duration: 0.45 },
      }}
      data-lifted={lifted ? "" : undefined}
      className="js-anim mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-full
        p-1.5 pl-4 shadow-float backdrop-blur-xl transition-shadow duration-500
        data-lifted:shadow-lift sm:pl-5"
    >
      {children}
    </motion.div>
  );
}
