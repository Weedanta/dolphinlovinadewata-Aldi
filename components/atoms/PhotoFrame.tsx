import Image from "next/image";
import { cn } from "@/lib/cn";
import { Glyph } from "./Glyph";

type Ratio = "cinema" | "portrait" | "landscape" | "square" | "band" | "tile" | "fill";

const ratios: Record<Ratio, string> = {
  cinema: "aspect-4/5 sm:aspect-16/10 lg:aspect-16/9",
  portrait: "aspect-4/5",
  landscape: "aspect-4/3",
  square: "aspect-4/5 sm:aspect-square",
  band: "aspect-3/2 sm:aspect-16/7 lg:aspect-[21/7]",
  tile: "aspect-square",
  // Takes its height from the grid row it is placed in.
  fill: "h-full",
};

/**
 * A photograph, cut to shape and dropped straight onto the page.
 *
 * It used to sit inside a translucent white tray with a hairline ring around
 * it. That treatment is the thing that made every picture look like a stock
 * component, so the tray is gone: the image carries its own corner radius, a
 * deep-water ground behind it while it loads, and a shadow that puts it above
 * the page rather than a border that outlines it.
 *
 * An overlay panel is stacked underneath on phones, where an overlapping card
 * would fight the image for touch targets, and floats over the lower left
 * corner from the large breakpoint up.
 */
export function PhotoFrame({
  src,
  alt,
  ratio = "cinema",
  priority = false,
  scrim = true,
  overlay,
  caption,
  position = "center",
  overlayWidth = "lg:w-[23rem]",
  sizes = "(min-width: 1280px) 1216px, 100vw",
  className,
}: {
  src: string;
  /*
    Required, with no empty default. The default used to be an empty string,
    which meant a caller who simply forgot shipped an undescribed photograph
    and nothing said so. A picture that genuinely is decoration can still pass
    "" deliberately, and that reads as the decision it is.
  */
  alt: string;
  ratio?: Ratio;
  priority?: boolean;
  scrim?: boolean;
  overlay?: React.ReactNode;
  /** A place name pinned to the lower left corner of the picture. */
  caption?: string;
  /** CSS object-position, for an upright picture cut to a wide frame. */
  position?: string;
  overlayWidth?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-shell)] bg-abyss shadow-lift",
          ratios[ratio],
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          draggable={false}
          className="absolute inset-0 object-cover"
          style={{ objectPosition: position }}
        />
        {scrim ? (
          <span aria-hidden className="absolute inset-0 bg-scrim-frame" />
        ) : null}
        {caption ? (
          <figcaption className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-abyss/75 px-3.5 py-2 text-[12.5px] font-semibold text-foam shadow-float sm:bottom-5 sm:left-5">
            <Glyph name="MapPin" size={14} />
            {caption}
          </figcaption>
        ) : null}
      </div>

      {overlay ? (
        <div
          className={cn(
            "mt-5 lg:absolute lg:bottom-7 lg:left-7 lg:mt-0",
            overlayWidth,
          )}
        >
          {overlay}
        </div>
      ) : null}
    </figure>
  );
}
