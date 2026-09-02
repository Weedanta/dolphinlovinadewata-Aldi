import Image from "next/image";
import type { Photo } from "@/content/gallery";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/**
 * A gallery photograph. The framed variant seats the image in a hairline tray
 * the way the hero does, and lifts a little under the pointer so a grid of
 * them reads as a set of objects rather than a wall of crops.
 */
export function GalleryTile({
  photo,
  dict,
  priority = false,
  framed = false,
  className,
}: {
  photo: Photo;
  dict: Dictionary;
  priority?: boolean;
  framed?: boolean;
  className?: string;
}) {
  const alt = dict.gallery.alt[photo.altKey as keyof typeof dict.gallery.alt];

  const image = (
    <Image
      src={photo.src}
      alt={alt}
      width={photo.width}
      height={photo.height}
      priority={priority}
      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
      draggable={false}
      className={cn(
        // The sand ground shows through until the file lands, so a slow
        // connection fills the grid in rather than punching holes in it.
        "h-full w-full bg-foam-warm object-cover",
        framed
          ? "rounded-[var(--radius-core)]"
          : "rounded-[var(--radius-soft)]",
        className,
      )}
    />
  );

  if (!framed) return image;

  return (
    <span
      className="block h-full rounded-[var(--radius-shell)] bg-foam/[0.07] p-1.5 ring-1 ring-foam/10
        transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]
        hover:-translate-y-1 hover:bg-foam/[0.14]"
    >
      <span className="block h-full overflow-hidden rounded-[var(--radius-core)]">
        {image}
      </span>
    </span>
  );
}
