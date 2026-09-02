"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { Photo } from "@/content/gallery";
import type { Dictionary } from "@/lib/i18n";

/**
 * A photograph printed rather than cropped into a grid. The white border and
 * the caption under it come from the way these trips are actually remembered,
 * as a handful of prints on a table, and the small rotation is what keeps a
 * row of them from snapping back into a spreadsheet.
 *
 * Pointing at one lifts it, straightens it and brings it to the front, which
 * is the same thing your hand does to a print you want to look at properly.
 * The tilt is dropped on small screens, where rotated targets overlap.
 */
const tilts = [-2, 1.4, -1.2, 2];

export function PolaroidTile({
  photo,
  dict,
  index = 0,
  priority = false,
}: {
  photo: Photo;
  dict: Dictionary;
  index?: number;
  priority?: boolean;
}) {
  const caption =
    dict.gallery.alt[photo.altKey as keyof typeof dict.gallery.alt];
  const tilt = tilts[index % tilts.length];

  return (
    <motion.figure
      initial={false}
      whileHover={{ rotate: 0, y: -10, scale: 1.02, zIndex: 10 }}
      whileFocus={{ rotate: 0, y: -10, scale: 1.02, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      // Framer owns this one: `whileHover` animates the tile back to square, so
      // the resting angle has to be a motion value it can drive, not a class it
      // would immediately overwrite with its own inline transform.
      style={{ rotate: tilt }}
      className="group flex h-full flex-col gap-3 rounded-[var(--radius-soft)] bg-white p-2.5 pb-3
        shadow-float max-lg:rotate-0!"
    >
      <span className="block overflow-hidden rounded-[calc(var(--radius-soft)-0.5rem)] bg-foam-warm">
        <Image
          src={photo.src}
          alt={caption}
          width={photo.width}
          height={photo.height}
          priority={priority}
          sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 88vw"
          draggable={false}
          className="aspect-4/5 w-full object-cover"
        />
      </span>
      <figcaption className="px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
        {caption}
      </figcaption>
    </motion.figure>
  );
}
