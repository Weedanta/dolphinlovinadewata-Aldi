import { PhotoIntroStage } from "@/components/organisms/PhotoIntroStage";

/*
  The photograph behind each inner page's title. One per route, so no two
  pages open on the same picture.
*/
const intros = {
  about: { src: "/photos/hero/slide-3-unique.webp", position: "center 18%" },
  packages: { src: "/photos/hero/slide-1-experience.webp", position: "center 55%" },
  stay: { src: "/photos/penginapan/taman-tepi-laut.webp", position: "center 54%" },
  documentation: { src: "/photos/background.jpg", position: "center 32%" },
  booking: { src: "/photos/hero/slide-2-journey.webp", position: "center 40%" },
} as const;

export type PhotoIntroKey = keyof typeof intros;

/** The photographic opening of an inner page. */
export function PhotoIntro({
  page,
  title,
  lede,
}: {
  page: PhotoIntroKey;
  title: string;
  lede: string;
}) {
  const { src, position } = intros[page];
  return (
    <PhotoIntroStage title={title} lede={lede} src={src} position={position} />
  );
}
