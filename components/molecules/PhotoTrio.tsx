import { PhotoFrame } from "@/components/atoms/PhotoFrame";
import { photoAlt } from "@/lib/altText";
import type { Dictionary } from "@/lib/i18n";

type TrioPhoto = { src: string; altKey: string; position?: string };

/**
 * One upright photograph with two squares stacked beside it.
 *
 * At three parts to two, a pair of squares stands almost exactly as tall as a
 * 3:4 picture, so an upright phone photo leads without being cut down to a
 * wide strip.
 */
export function PhotoTrio({
  lead,
  pair,
  dict,
}: {
  lead: TrioPhoto;
  pair: readonly TrioPhoto[];
  dict: Dictionary;
}) {
  return (
    <div className="grid grid-cols-[3fr_2fr] gap-3 sm:gap-4">
      <PhotoFrame
        src={lead.src}
        alt={photoAlt(dict, lead.altKey)}
        ratio="fill"
        scrim={false}
        position={lead.position}
        sizes="(min-width: 1024px) 28vw, 56vw"
        className="row-span-2"
      />
      {pair.map((photo) => (
        <PhotoFrame
          key={photo.src}
          src={photo.src}
          alt={photoAlt(dict, photo.altKey)}
          ratio="tile"
          scrim={false}
          position={photo.position}
          sizes="(min-width: 1024px) 19vw, 38vw"
        />
      ))}
    </div>
  );
}
