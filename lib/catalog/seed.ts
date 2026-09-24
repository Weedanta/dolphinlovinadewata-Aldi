import type { Catalog, LocalizedText, PickupArea, PriceTier } from "@/content/types";

/**
 * The catalog as the client's price sheet of 24 September gives it.
 *
 * It has two jobs: the emergency fallback for getCatalog() when the database
 * cannot be read and nothing is cached, and the fixture the pure tests price
 * against. After the first edit in the admin panel it can drift from the
 * database, so it is an outage measure and not a second source of truth.
 *
 * Prices in IDR per person. Source rows, for auditing:
 *   Sharing boat, sunrise          everyone               75k                    ±2–3 h
 *   Private, sunrise               1 / 2 / 3 / 4 / 5–10   450/250/200/175/150k   ±2–3 h
 *   Private, swimming              1 / 2 / 3 / 4 / 5–10   500/300/250/225/200k   ±2–3 h
 *   Private, snorkeling            1–2 / 3–10             150/125k               ±1–2 h
 *   Private, dolphin + snorkeling  1 / 2 / 3 / 4 / 5–10   500/300/250/225/200k   ±2–3 h
 *   Private, full experience       1 / 2 / 3 / 4 / 5–10   550/350/300/275/250k   ±2–3 h
 *
 * The last band is written without a ceiling: ten is the boat's capacity,
 * which the party stepper already enforces, and a tier ladder must cover
 * every party size.
 *
 * The sharing boat is one guaranteed rate for everyone. Older sheets gave it
 * bands, but those counted strangers sold to separately, so the band a guest
 * landed in was decided after they had paid.
 */

const t = (id: string, en: string): LocalizedText => ({ id, en });

const ticket = t("Tiket Dolphin Watching Lovina", "Lovina Dolphin Watching Ticket");
const snorkelGear = t("Perlengkapan snorkeling", "Snorkelling equipment");
const privateBoat = t("Kapal pribadi untuk rombongan Anda", "Private boat for your group");
const captain = t("Kapten lokal berpengalaman", "Experienced local captain");
const lifeJacket = t("Pelampung untuk setiap penumpang", "Life jacket for each passenger");
const coffeeBreak = t(
  "Kopi atau teh sebelum dan sesudah perjalanan",
  "Coffee or tea before and after the trip",
);
const shower = t("Shower & kamar mandi", "Shower & clean bathroom");
const hammock = t("Kapal dengan hammock", "Boat with hammock");
const toilet = t("Toilet di basecamp", "Toilet at basecamp");
const parking = t("Area parkir luas", "Spacious parking area");
const meal = t("Sarapan atau makan siang di restoran", "Breakfast or lunch at restaurant");

const sharedHighlights = [t("Kapal bersama", "Shared boat"), t("Kapten lokal", "Local captain")];
const privateHighlights = [t("Kapal pribadi", "Private boat"), t("Kapten lokal", "Local captain")];

const privateComforts = [privateBoat, captain, lifeJacket, coffeeBreak, shower, hammock, toilet, parking];

/** One price for each party size from one to four, then one rate from five up. */
const ladder = (
  one: number,
  two: number,
  three: number,
  four: number,
  fivePlus: number,
): PriceTier[] => [
  { minPax: 1, maxPax: 1, pricePerPersonIdr: one },
  { minPax: 2, maxPax: 2, pricePerPersonIdr: two },
  { minPax: 3, maxPax: 3, pricePerPersonIdr: three },
  { minPax: 4, maxPax: 4, pricePerPersonIdr: four },
  { minPax: 5, maxPax: null, pricePerPersonIdr: fivePlus },
];

/** Every row of the client's pickup table is an estimate ("±"), per vehicle. */
const area = (
  id: string,
  name: string,
  leadMinutes: number,
  surchargeIdr: number,
  sortOrder: number,
): PickupArea => ({
  id,
  name,
  photoUrl: null,
  leadMinutes,
  surchargeIdr,
  estimated: true,
  onRequest: false,
  sortOrder,
  isActive: true,
});

export const seedCatalog: Catalog = {
  packages: [
    {
      id: "sharing-sunrise",
      boat: "sharing",
      durationMinutes: 120,
      durationMaxMinutes: 180,
      name: t("Dolphin Watching & Sunrise — Sharing Boat", "Dolphin Watching & Sunrise — Sharing Boat"),
      blurb: t(
        "Pilihan hemat untuk menikmati pengalaman dolphin watching dan matahari terbit bersama wisatawan lainnya. Cocok untuk Anda yang bepergian sendiri maupun bersama teman.",
        "A great value choice to enjoy dolphin watching and sunrise together with fellow travellers. Perfect whether you travel solo or with friends.",
      ),
      highlights: sharedHighlights,
      tiers: [{ minPax: 1, maxPax: null, pricePerPersonIdr: 75_000 }],
      includes: [ticket, captain, lifeJacket, coffeeBreak],
      excludes: [],
      activities: ["sunrise", "dolphins"],
      photoUrl: null,
      sortOrder: 5,
      isActive: true,
    },
    {
      id: "private-sunrise",
      boat: "private",
      durationMinutes: 120,
      durationMaxMinutes: 180,
      name: t("Dolphin Watching & Sunrise", "Dolphin Watching & Sunrise"),
      blurb: t(
        "Kapal khusus untuk rombongan Anda, dengan rangkaian trip serupa open trip: menikmati matahari terbit dan kawanan lumba-lumba.",
        "A private boat dedicated to your group, following the same morning trip: sunrise and wild dolphins.",
      ),
      highlights: privateHighlights,
      tiers: ladder(450_000, 250_000, 200_000, 175_000, 150_000),
      includes: [ticket, ...privateComforts],
      excludes: [meal],
      activities: ["sunrise", "dolphins"],
      photoUrl: null,
      sortOrder: 10,
      isActive: true,
    },
    {
      id: "private-swim",
      boat: "private",
      durationMinutes: 120,
      durationMaxMinutes: 180,
      name: t("Dolphin Watching & Swimming", "Dolphin Watching & Swimming"),
      blurb: t(
        "Kapten mendekat perlahan, lalu Anda bisa turun ke air saat kawanan sudah tenang. Langsung menuju lumba-lumba dengan kapal pribadi.",
        "The captain approaches gently so you can enter the water once the pod settles. Straight to the dolphins on your private boat.",
      ),
      highlights: privateHighlights,
      tiers: ladder(500_000, 300_000, 250_000, 225_000, 200_000),
      includes: [ticket, ...privateComforts],
      excludes: [meal],
      activities: ["dolphins", "swim"],
      photoUrl: null,
      sortOrder: 20,
      isActive: true,
    },
    {
      id: "private-snorkeling",
      boat: "private",
      durationMinutes: 60,
      durationMaxMinutes: 120,
      name: t("Snorkeling at the Coral Reef", "Snorkeling at the Coral Reef"),
      blurb: t(
        "Satu sampai dua jam di karang terbaik Lovina, perlengkapan snorkeling sudah termasuk. Trip santai bersama rombongan Anda.",
        "One to two hours over Lovina's best coral reef, with snorkelling equipment included. A relaxed private trip for your group.",
      ),
      highlights: privateHighlights,
      tiers: [
        { minPax: 1, maxPax: 2, pricePerPersonIdr: 150_000 },
        { minPax: 3, maxPax: null, pricePerPersonIdr: 125_000 },
      ],
      includes: [ticket, snorkelGear, ...privateComforts],
      excludes: [meal],
      activities: ["snorkeling"],
      photoUrl: null,
      sortOrder: 30,
      isActive: true,
    },
    {
      id: "private-dolphin-snorkeling",
      boat: "private",
      durationMinutes: 120,
      durationMaxMinutes: 180,
      name: t("Dolphin Watching & Snorkeling", "Dolphin Watching & Snorkeling"),
      blurb: t(
        "Menyaksikan kawanan lumba-lumba dari dekat, lalu lanjut snorkeling di karang Lovina, dengan kapal pribadi untuk rombongan Anda.",
        "Watch the dolphin pods up close, then snorkel over Lovina's reef, on a private boat for your group.",
      ),
      highlights: privateHighlights,
      tiers: ladder(500_000, 300_000, 250_000, 225_000, 200_000),
      includes: [ticket, snorkelGear, ...privateComforts],
      excludes: [meal],
      activities: ["dolphins", "snorkeling"],
      photoUrl: null,
      sortOrder: 40,
      isActive: true,
    },
    {
      id: "private-all",
      boat: "private",
      durationMinutes: 120,
      durationMaxMinutes: 180,
      name: t(
        "Full Experience — Dolphin, Swimming & Snorkeling",
        "Full Experience — Dolphin, Swimming & Snorkeling",
      ),
      blurb: t(
        "Paket paling lengkap. Matahari terbit, lumba-lumba, berenang, snorkeling di karang, dengan kapal pribadi untuk rombongan Anda.",
        "The complete morning package: sunrise, dolphins, swimming, snorkelling over the reef, with a private boat for your group.",
      ),
      highlights: privateHighlights,
      tiers: ladder(550_000, 350_000, 300_000, 275_000, 250_000),
      includes: [ticket, snorkelGear, ...privateComforts],
      excludes: [meal],
      activities: ["sunrise", "dolphins", "swim", "snorkeling"],
      photoUrl: null,
      sortOrder: 50,
      isActive: true,
    },
  ],

  /*
    The sheet quotes both extras as "mulai dari", so they stay flagged
    `estimated` and surface in the UI as "confirm on WhatsApp". Snorkelling is
    no longer an extra: it is sold as its own package now.
  */
  addOns: [
    {
      id: "underwater-camera",
      name: t("Sewa Kamera GoPro", "GoPro Camera Rental"),
      blurb: t(
        "Satu kamera untuk satu kapal. Hasil fotonya kami kirim setelah trip.",
        "One camera per boat. We send you the files after the trip.",
      ),
      photoUrl: null,
      icon: "Camera",
      pricing: { kind: "flat", priceIdr: 250_000 },
      estimated: true,
      boats: ["sharing", "private"],
      sortOrder: 20,
      isActive: true,
    },
    {
      id: "breakfast",
      name: t("Sarapan", "Breakfast"),
      blurb: t(
        "Nasi goreng atau pancake di restoran setelah trip.",
        "Fried rice or pancakes at the restaurant afterwards.",
      ),
      photoUrl: null,
      icon: "UtensilsCrossed",
      pricing: { kind: "perPerson", priceIdr: 25_000 },
      estimated: true,
      boats: ["sharing", "private"],
      sortOrder: 30,
      isActive: true,
    },
  ],

  /*
    Straight from the client's pickup table: minutes before the 05.45 meeting
    time, and a fee charged once per vehicle. "Area Lainnya" has neither and
    is confirmed on WhatsApp.
  */
  pickups: [
    area("kalibukbuk", "Kalibukbuk", 25, 100_000, 10),
    area("lovina", "Lovina", 30, 100_000, 20),
    area("singaraja", "Singaraja", 45, 150_000, 30),
    area("seririt", "Seririt", 45, 250_000, 40),
    area("munduk", "Munduk", 90, 400_000, 50),
    area("bedugul", "Bedugul", 90, 400_000, 60),
    area("pemuteran", "Pemuteran", 90, 500_000, 70),
    area("kintamani", "Kintamani", 135, 600_000, 80),
    area("ubud", "Ubud", 180, 650_000, 90),
    area("amed", "Amed & Tulamben", 195, 700_000, 100),
    area("sanur", "Sanur", 210, 650_000, 110),
    area("canggu", "Canggu & Seminyak", 210, 650_000, 120),
    area("kuta", "Kuta & Bandara", 225, 650_000, 130),
    area("nusa-dua", "Nusa Dua & Jimbaran", 240, 800_000, 140),
    area("uluwatu", "Uluwatu", 255, 800_000, 150),
    { ...area("lainnya", "Area Lainnya", 0, 0, 160), onRequest: true },
  ],
};
