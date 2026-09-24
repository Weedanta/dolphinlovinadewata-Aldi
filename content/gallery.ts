import type { RouteKey } from "@/lib/routes";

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

/** The four prints the home page teases the gallery with. */
export const featuredPhotos = photos.slice(0, 4);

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

export type SharePhoto = {
  /** A JPEG: the card is re-encoded as JPEG, and the hero WebPs are the same pictures. */
  src: string;
  altKey: string;
};

/**
 * The photograph behind each page's share card, the picture a chat app shows
 * when someone pastes the link.
 *
 * Each page gets the photograph that argues what the page is for, rather than
 * one card for the whole site: the leap for the offer and the booking, the
 * boats waiting at a distance for how we approach a pod, the bow at dawn for
 * the price list, one of the client's own frames for the gallery. The card is
 * cut from the middle of each, so every subject here sits in its photograph's
 * middle band.
 */
export const sharePhotos: Record<RouteKey, SharePhoto> = {
  home: { src: "/photos/hero/slide-1-experience.jpg", altKey: "leap" },
  about: { src: "/photos/hero/slide-3-unique.jpg", altKey: "pod" },
  packages: { src: "/photos/hero/slide-2-journey.jpg", altKey: "morningBoat" },
  documentation: { src: "/photos/watching/w2.jpg", altKey: "pod" },
  booking: { src: "/photos/hero/slide-1-experience.jpg", altKey: "leap" },
  links: { src: "/photos/background.jpg", altKey: "portrait" },
};

export const galleryCategories: GalleryCategory[] = ["watching", "swimming", "snorkeling"];

/** Where one of a hero chapter's two buttons goes. `hash` scrolls the home page. */
export type HeroDestination = { route: RouteKey; hash?: string };

export type HeroSlide = {
  src: string;
  width: number;
  height: number;
  altKey: string;
  /** Whether the starting rate is set under the paragraph on this chapter. */
  price: boolean;
  primary: HeroDestination;
  secondary: HeroDestination;
};

/**
 * The three chapters the home hero cycles through, one every ten seconds.
 *
 * The client asked for the hero to argue three separate things rather than
 * narrate one morning three times over: what the trip is (the experience), how
 * the morning runs (the journey), and what this operator does that the other
 * boats on the same beach do not (waiting instead of chasing). So a chapter is
 * a photograph, two destinations, and the question of whether the price belongs
 * on it. The words for each are in the dictionary, in this order.
 *
 * Photograph and destination travel together on purpose. A chapter that argues
 * the itinerary and then sends the reader to the gallery is the same failure as
 * a headline about a sunrise sitting over a photograph of a reef.
 *
 * The price is carried by the first chapter alone. That is the one making the
 * offer; on the other two, a starting rate under a sentence about a 05.45
 * meeting point or about keeping our distance reads as a price tag stapled to
 * an argument.
 *
 * Only the first is fetched eagerly. The other two are ordinary lazy images
 * and have ten seconds to arrive before anyone sees them.
 */
/**
 * The ground of the closing call to action on every page: the bow of a jukung
 * pointing out over flat water at dawn, the same frame as the second hero
 * slide. It sits under a heavy scrim, so it is never the subject.
 */
export const closingPhoto = "/photos/hero/slide-2-journey.webp";

export const heroSlides = [
  {
    /*
      Slide 1 - Pengalaman: Perahu jukung tradisional dengan wisatawan di perairan
      Lovina saat matahari terbit, lumba-lumba melompat lincah di perairan tenang
      dengan latar perbukitan Bali Utara.
    */
    src: "/photos/hero/slide-1-experience.webp",
    width: 1920,
    height: 1080,
    altKey: "leap",
    price: true,
    primary: { route: "booking" },
    secondary: { route: "packages" },
  },
  {
    /*
      Slide 2 - Perjalanan: POV atmosferik dari haluan perahu jukung di laut
      Lovina yang tenang pada pukul 06.00 pagi, dengan latar siluet pegunungan
      dan fajar keemasan yang jernih tanpa blur.
    */
    src: "/photos/hero/slide-2-journey.webp",
    width: 1920,
    height: 1080,
    altKey: "morningBoat",
    price: false,
    primary: { route: "packages" },
    secondary: { route: "home", hash: "itinerary" },
  },
  {
    /*
      Slide 3 - Keunikan: Kawanan lumba-lumba liar berenang damai dan naik ke
      permukaan laut di pagi hari, dengan kapal menunggu di kejauhan dengan mesin
      mati ("kami tidak mengejar, kami menunggu").
    */
    src: "/photos/hero/slide-3-unique.webp",
    width: 1920,
    height: 1080,
    altKey: "pod",
    price: false,
    primary: { route: "about" },
    secondary: { route: "booking" },
  },
] as const satisfies readonly HeroSlide[];
