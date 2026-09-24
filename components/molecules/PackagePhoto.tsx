import Image from "next/image";
import { cn } from "@/lib/cn";

const ratios = {
  card: "aspect-16/10",
  tile: "aspect-16/11",
  compact: "aspect-16/7",
} as const;

const sizes = {
  card: "(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw",
  tile: "(min-width: 1280px) 250px, (min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw",
  compact: "(min-width: 640px) 560px, 100vw",
} as const;

/**
 * The photograph at the head of a package card.
 *
 * It is cut to a fixed ratio so a card never changes height when the picture
 * arrives, and it stands on deep water while it loads. There is no border and
 * no ring: the shadow lifts it off the card, which is how the rest of the site
 * separates one solid surface from another.
 *
 * A package with no photo simply does not render this, so the card falls back
 * to exactly the layout it had before photos existed.
 */
export function PackagePhoto({
  src,
  alt,
  ratio = "card",
  className,
}: {
  src: string;
  /** Required: the caller says what the picture shows, or passes "" on purpose. */
  alt: string;
  ratio?: keyof typeof ratios;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative block overflow-hidden rounded-[var(--radius-soft)] bg-abyss shadow-float",
        ratios[ratio],
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes[ratio]}
        draggable={false}
        className="object-cover object-center"
      />
    </span>
  );
}
