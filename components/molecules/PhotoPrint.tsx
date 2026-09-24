import Image from "next/image";
import type { CSSProperties } from "react";
import type { Photo } from "@/content/gallery";
import { cn } from "@/lib/cn";

/**
 * A photograph as a print rather than a crop.
 *
 * The gallery used to be eleven images cut straight into a masonry grid, which
 * is what every stock template does with a folder of pictures. These are the
 * client's own photographs of their own mornings, and they are remembered the
 * way prints are: a handful of them dropped on a table, each one on its own
 * board, each sitting at its own small angle.
 *
 * So the mount is solid paper white with the image window inset inside it,
 * and nothing written under it: the photographs speak for themselves, and the
 * description lives only in `alt`. The two radii stay concentric:
 * `--radius-soft` outside, the same value less the padding inside.
 *
 * `index` picks the resting angle off a short cycle, so a row never repeats
 * the same tilt twice running. The tilt is dropped below `sm`, where rotated
 * targets in a single column overlap each other, and it straightens under the
 * pointer, which is what a hand does to a print it wants to look at properly.
 * Both of those hang off a `group` on whatever wraps this.
 */
const tilts = ["-1.9deg", "1.5deg", "-1.1deg", "2.1deg", "-0.6deg", "1.2deg"];

export function PhotoPrint({
  photo,
  alt,
  index = 0,
  sizes = "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw",
  priority = false,
  className,
}: {
  photo: Photo;
  alt: string;
  index?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure
      style={{ "--tilt": tilts[index % tilts.length] } as CSSProperties}
      className={cn(
        "rounded-[var(--radius-soft)] bg-white p-2.5 shadow-float",
        "transition-[transform,box-shadow] duration-500 ease-[var(--ease-spring)]",
        "sm:rotate-[var(--tilt)]",
        "group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:shadow-raise",
        "group-focus-visible:-translate-y-1.5 group-focus-visible:rotate-0",
        className,
      )}
    >
      <span className="block overflow-hidden rounded-[calc(var(--radius-soft)-0.625rem)] bg-foam-warm">
        <Image
          src={photo.src}
          alt={alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={priority}
          draggable={false}
          className="h-auto w-full"
        />
      </span>
    </figure>
  );
}
