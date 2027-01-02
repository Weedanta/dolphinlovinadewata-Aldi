import type { RouteKey } from "@/lib/routes";

export type GalleryCategory = "watching" | "swimming" | "snorkeling";

/** The filters on the rooms page, whose photographs live in content/stay.ts. */
export type StayCategory = "room" | "bathroom" | "garden";

export type PhotoCategory = GalleryCategory | StayCategory;

export type Photo = {
  src: string;
  width: number;
  height: number;
  category: PhotoCategory;
  /** Alt text key, resolved per locale in the dictionary. */
  altKey: string;
};

/**
 * The client's own photographs, carried over from the previous site.
 * Dimensions are read from the files themselves so next/image can reserve
 * space and keep cumulative layout shift at zero.
 */
export const photos: Photo[] = [
  { src: "/photos/dokumentasi/01-dolphin-watching-swimming.webp", width: 1082, height: 1454, category: "swimming", altKey: "dolphinWatchingSwimming" },
  { src: "/photos/dokumentasi/02-snorkeling.webp", width: 1169, height: 1345, category: "snorkeling", altKey: "snorkelingShallow" },
  { src: "/photos/dokumentasi/03-snorkeling-coral-reef.webp", width: 1121, height: 1403, category: "snorkeling", altKey: "snorkelingReef" },
  { src: "/photos/dokumentasi/04-dolphin-watching-sunrise.webp", width: 1448, height: 1086, category: "watching", altKey: "watchingSunrise" },
  { src: "/photos/dokumentasi/05-swimming.webp", width: 1084, height: 1451, category: "swimming", altKey: "swimmingOpenSea" },
  { src: "/photos/dokumentasi/06-swimming-with-dolphin.webp", width: 1100, height: 1430, category: "swimming", altKey: "swimmingWithDolphin" },
  { src: "/photos/dokumentasi/07-dolphin.webp", width: 1609, height: 978, category: "watching", altKey: "dolphin" },
  { src: "/photos/dokumentasi/08-snorkeling-at-coral.webp", width: 1448, height: 1086, category: "snorkeling", altKey: "snorkelingAtCoral" },
  { src: "/photos/dokumentasi/09-swimming-with-dolphins.webp", width: 1047, height: 1503, category: "swimming", altKey: "swimmingDolphinsPod" },
  { src: "/photos/dokumentasi/10-bintang-laut.webp", width: 1447, height: 1087, category: "snorkeling", altKey: "starfish" },
  { src: "/photos/dokumentasi/11-suasana-di-atas-kapal.webp", width: 1454, height: 1082, category: "watching", altKey: "boatAtmosphere" },
  { src: "/photos/dokumentasi/12-snorkeling.webp", width: 736, height: 1104, category: "snorkeling", altKey: "snorkelingTropical" },
  { src: "/photos/dokumentasi/13-sunrise-dolphins.webp", width: 736, height: 1349, category: "watching", altKey: "sunriseDolphinsView" },
  { src: "/photos/dokumentasi/14-foto-dengan-teman.webp", width: 1254, height: 1254, category: "watching", altKey: "photoWithFriends" },
  { src: "/photos/dokumentasi/15-sunrise-dolphins-pagi.webp", width: 1115, height: 1411, category: "watching", altKey: "sunriseDolphinsMorning" },
  { src: "/photos/dokumentasi/16-sunrise-1.webp", width: 1469, height: 1071, category: "watching", altKey: "sunriseSky" },
  { src: "/photos/dokumentasi/17-sunrise-2.webp", width: 1104, height: 1425, category: "watching", altKey: "sunriseCoast" },
  { src: "/photos/dokumentasi/18-ikan-badut-anemon.webp", width: 1254, height: 1254, category: "snorkeling", altKey: "clownfishAnemone" },
  { src: "/photos/dokumentasi/19-suasana-pagi-hari.webp", width: 1777, height: 885, category: "watching", altKey: "morningCalm" },
  { src: "/photos/dokumentasi/20-foto-sendiri-di-perahu.webp", width: 1153, height: 1364, category: "watching", altKey: "soloOnBoat" },
  { src: "/photos/dokumentasi/21-perahu-jukung.webp", width: 1104, height: 1424, category: "watching", altKey: "jukungBoat" },
  { src: "/photos/dokumentasi/22-foto-keluarga.webp", width: 1786, height: 881, category: "watching", altKey: "familyPhoto" },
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
  src: "/photos/dokumentasi/11-suasana-di-atas-kapal.webp",
  width: 1454,
  height: 1082,
  altKey: "boatAtmosphere",
} as const;

export type SharePhoto = {
  /** A JPEG or WebP: the card is re-encoded as JPEG, and the hero WebPs are the same pictures. */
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
 * the price list, the room with its doors open to the sea for the rooms, one of
 * the client's own frames for the gallery. The card is
 * cut from the middle of each, so every subject here sits in its photograph's
 * middle band.
 */
export const sharePhotos: Record<RouteKey, SharePhoto> = {
  home: { src: "/photos/hero/slide-1-experience.jpg", altKey: "leap" },
  about: { src: "/photos/hero/slide-3-unique.jpg", altKey: "pod" },
  packages: { src: "/photos/hero/slide-2-journey.jpg", altKey: "morningBoat" },
  stay: { src: "/photos/hero/slide-4-stay.jpg", altKey: "staySeaView" },
  documentation: { src: "/photos/dokumentasi/04-dolphin-watching-sunrise.webp", altKey: "watchingSunrise" },
  booking: { src: "/photos/hero/slide-1-experience.jpg", altKey: "leap" },
  links: { src: "/photos/background.jpg", altKey: "portrait" },
};

export const galleryCategories: GalleryCategory[] = ["watching", "swimming", "snorkeling"];

/**
 * Where one of a hero chapter's two buttons goes. `hash` scrolls the home page.
 * A room is not something the site can price, so that chapter's second button
 * opens WhatsApp with the question already written.
 */
export type HeroDestination =
  | { route: RouteKey; hash?: string }
  | { whatsapp: "stay" };

export type HeroSlide = {
  src: string;
  width: number;
  height: number;
  altKey: string;
  /** CSS object-position, for a picture whose subject is not in its middle. */
  position?: string;
  /** Which four facts sit under the copy: what the trip comes with, or the room. */
  highlights: "trip" | "stay";
  /** Whether the starting rate is set under the paragraph on this chapter. */
  price: boolean;
  primary: HeroDestination;
  secondary: HeroDestination;
};

/**
 * The four chapters the home hero cycles through, one every ten seconds.
 *
 * The client asked for the hero to argue separate things rather than narrate
 * one morning several times over: what the trip is (the experience), how the
 * morning runs (the journey), what this operator does that the other boats on
 * the same beach do not (waiting instead of chasing), and, added later, that
 * there are rooms to let where the boats leave from. So a chapter is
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
 * Only the first is fetched eagerly. The others are ordinary lazy images
 * and have ten seconds to arrive before anyone sees them.
 *
 * The sources are the JPEG masters, not the WebP copies beside them. next/image
 * re-encodes whatever it is given, and starting from a file that had already
 * been through a lossy WebP pass compressed the photograph twice, which is
 * where most of the softness on the first screen came from.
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
    src: "/photos/hero/slide-1-experience.jpg",
    width: 1920,
    height: 1080,
    altKey: "leap",
    highlights: "trip",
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
    src: "/photos/hero/slide-2-journey.jpg",
    width: 1920,
    height: 1080,
    altKey: "morningBoat",
    highlights: "trip",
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
    src: "/photos/hero/slide-3-unique.jpg",
    width: 1920,
    height: 1080,
    altKey: "pod",
    highlights: "trip",
    price: false,
    primary: { route: "about" },
    secondary: { route: "booking" },
  },
  {
    /*
      Slide 4 - Penginapan: pintu kamar terbuka ke teras, taman dan laut.

      Foto dari klien ini tegak dan hanya 960 piksel lebarnya, jadi di layar
      desktop ia diperbesar dan terlihat lebih lembut daripada tiga slide lain.
      Ganti berkasnya begitu klien mengirim foto aslinya, ubah width dan height
      di bawah, dan tidak ada lagi yang perlu disentuh.
    */
    src: "/photos/hero/slide-4-stay.jpg",
    width: 960,
    height: 1280,
    altKey: "staySeaView",
    position: "center 26%",
    highlights: "stay",
    price: false,
    primary: { route: "stay" },
    secondary: { whatsapp: "stay" },
  },
] as const satisfies readonly HeroSlide[];
