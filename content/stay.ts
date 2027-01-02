import type { GlyphName } from "@/components/atoms/Glyph";
import type { Photo, StayCategory } from "@/content/gallery";

/**
 * The rooms beside the boats.
 *
 * The client lets four rooms on the beach, in the same place the trips leave
 * from. A room is priced by the night and depends on which nights are free, so
 * the trip builder only asks for one: it never adds to the total, and the
 * question travels in the WhatsApp message with the rest of the trip.
 *
 * Nothing here carries a rate. The client quotes it in the chat.
 */
export const stayRoomCount = 4;

const dir = "/photos/penginapan";

/* Every file the client sent is 960 by 1280, straight off a phone. */
const portrait = { width: 960, height: 1280 } as const;

export const stayPhotos: Photo[] = [
  { src: `${dir}/kamar-menghadap-laut.webp`, ...portrait, category: "room", altKey: "staySeaView" },
  { src: `${dir}/tempat-tidur.webp`, ...portrait, category: "room", altKey: "stayBed" },
  { src: `${dir}/teras-kamar.webp`, ...portrait, category: "garden", altKey: "stayTerrace" },
  { src: `${dir}/taman-tepi-laut.webp`, ...portrait, category: "garden", altKey: "staySeaGarden" },
  { src: `${dir}/kamar-mandi-shower.webp`, ...portrait, category: "bathroom", altKey: "stayShower" },
  { src: `${dir}/tv-dan-lemari.webp`, ...portrait, category: "room", altKey: "stayTv" },
  { src: `${dir}/pintu-kamar.webp`, ...portrait, category: "room", altKey: "stayDoor" },
  { src: `${dir}/taman-dan-teras.webp`, ...portrait, category: "garden", altKey: "stayGarden" },
  { src: `${dir}/kamar-mandi-wastafel.webp`, ...portrait, category: "bathroom", altKey: "stayBasin" },
  { src: `${dir}/gerbang-masuk.webp`, ...portrait, category: "garden", altKey: "stayGate" },
  { src: `${dir}/lemari-dan-ac.webp`, ...portrait, category: "room", altKey: "stayWardrobe" },
  { src: `${dir}/taman-kamboja.webp`, ...portrait, category: "garden", altKey: "stayFrangipani" },
  { src: `${dir}/kamar-mandi.webp`, ...portrait, category: "bathroom", altKey: "stayBathroom" },
];

export const stayCategories: StayCategory[] = ["room", "bathroom", "garden"];

/** The picture beside the story on the rooms page. */
export const stayStoryPhoto = { src: `${dir}/teras-kamar.webp`, altKey: "stayTerrace" } as const;

/**
 * The home page teaser. The building in daylight leads, kept upright as it was
 * shot, with the sea from the doorway and the bed beside it as squares.
 */
export const stayTeaserPhotos = {
  lead: { src: `${dir}/teras-kamar.webp`, altKey: "stayTerrace" },
  pair: [
    { src: `${dir}/kamar-menghadap-laut.webp`, altKey: "staySeaView", position: "center 30%" },
    { src: `${dir}/tempat-tidur.webp`, altKey: "stayBed", position: "center 85%" },
  ],
} as const;

/** The thumbnail of the room wherever it is offered beside the add-ons. */
export const stayAddOnPhoto = `${dir}/tempat-tidur.webp`;

/** The ground of the closing call to action on the rooms page. */
export const stayClosingPhoto = `${dir}/taman-tepi-laut.webp`;

type StayEntry = { id: string; icon: GlyphName };

/**
 * Only what can be seen in the client's own photographs. Wi-Fi, hot water and
 * breakfast are not listed because nobody has confirmed them: add them here
 * and in both dictionaries once the client does.
 */
export const stayFacilities: StayEntry[] = [
  { id: "terrace", icon: "Armchair" },
  { id: "bed", icon: "BedDouble" },
  { id: "ac", icon: "AirVent" },
  { id: "tv", icon: "Tv" },
  { id: "wardrobe", icon: "Shirt" },
  { id: "bathroom", icon: "ShowerHead" },
  { id: "hairDryer", icon: "Wind" },
  { id: "garden", icon: "TreePalm" },
];

/* In the order the dictionary lists them: the beach, the basecamp, the rooms. */
export const stayFeatureIcons: GlyphName[] = ["Waves", "Ship", "BedDouble"];

/** What the hero lists on the rooms chapter, in place of the trip facilities. */
export const stayHighlights: StayEntry[] = [
  { id: "stayRooms", icon: "BedDouble" },
  { id: "stayBasecamp", icon: "Ship" },
  { id: "stayAc", icon: "AirVent" },
  { id: "stayBathroom", icon: "ShowerHead" },
];
