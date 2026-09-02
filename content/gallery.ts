export type GalleryCategory = "watching" | "swimming" | "snorkeling";

export type Photo = {
  src: string;
  width: number;
  height: number;
  category: GalleryCategory;
  /** Alt text key, resolved per locale in the dictionary. */
  altKey: string;
};

/**
 * The client's own photographs, carried over from the previous site.
 * Dimensions are read from the files themselves so next/image can reserve
 * space and keep cumulative layout shift at zero.
 */
export const photos: Photo[] = [
  { src: "/photos/watching/w2.jpg", width: 1170, height: 1560, category: "watching", altKey: "pod" },
  { src: "/photos/swimming/s2.jpg", width: 1170, height: 1560, category: "swimming", altKey: "towed" },
  { src: "/photos/watching/w4.jpeg", width: 736, height: 1349, category: "watching", altKey: "sunriseBoat" },
  { src: "/photos/snorkeling/sn4.jpeg", width: 736, height: 1104, category: "snorkeling", altKey: "reef" },
  { src: "/photos/swimming/s1.jpg", width: 780, height: 1040, category: "swimming", altKey: "swimmer" },
  { src: "/photos/snorkeling/sn2.jpeg", width: 736, height: 920, category: "snorkeling", altKey: "fish" },
  { src: "/photos/watching/w3.jpeg", width: 735, height: 958, category: "watching", altKey: "horizon" },
  { src: "/photos/swimming/s3.jpeg", width: 667, height: 1000, category: "swimming", altKey: "surface" },
  { src: "/photos/snorkeling/sn3.jpeg", width: 735, height: 840, category: "snorkeling", altKey: "coral" },
  { src: "/photos/swimming/s4.jpg", width: 780, height: 585, category: "swimming", altKey: "hammock" },
  { src: "/photos/snorkeling/sn1.jpg", width: 669, height: 446, category: "snorkeling", altKey: "shallows" },
];

/**
 * The hero photograph: the leaping spinner at sunrise, with a jukung and the
 * North Bali ridge behind it. It carries the whole proposition in one frame.
 *
 * It is the smallest file we show large, but it survives the frame because it
 * is almost all water, haze and sky. There is very little fine detail in it to
 * lose, and the warm pastel it is lit in is the same light the page is built
 * from, so the picture sits in the ground rather than on top of it.
 */
export const heroPhoto = {
  src: "/photos/watching/w1.jpg",
  width: 720,
  height: 443,
} as const;

/** The close portrait, used where a single quiet image is wanted. */
export const portraitPhoto = {
  src: "/photos/background.jpg",
  width: 2048,
  height: 2048,
  altKey: "portrait",
} as const;

/**
 * The tall image beside the About story. Kept separate from the About banner
 * so the same photograph does not appear twice on one screen.
 */
export const storyPhoto = {
  src: "/photos/swimming/s2.jpg",
  width: 1170,
  height: 1560,
  altKey: "towed",
} as const;

export const galleryCategories: GalleryCategory[] = ["watching", "swimming", "snorkeling"];

/**
 * The three photographs the home hero cycles through, one every ten seconds.
 *
 * They are the largest files we hold, which matters here because each one is
 * stretched across the whole viewport rather than seated in a column. They are
 * also ordered as a narrative, and the copy in the dictionary is written to
 * match that order: leaving in the dark, the pod surfacing, then the water.
 *
 * Only the first is fetched eagerly. The other two are ordinary lazy images
 * and have ten seconds to arrive before anyone sees them.
 */
export const heroSlides = [
  { src: "/photos/background.jpg", width: 2048, height: 2048, altKey: "portrait" },
  { src: "/photos/watching/w2.jpg", width: 1170, height: 1560, altKey: "pod" },
  { src: "/photos/swimming/s2.jpg", width: 1170, height: 1560, altKey: "towed" },
] as const;
