import type { Catalog, LocalizedText } from "@/content/types";

/**
 * The catalog exactly as it was before the price list moved into Supabase.
 *
 * It has two jobs: the emergency fallback for getCatalog() when the database
 * cannot be read and nothing is cached, and the fixture the pure tests price
 * against. After the first edit in the admin panel it can drift from the
 * database, so it is an outage measure and not a second source of truth.
 *
 * Prices in IDR per person, from the client's printed price list.
 *
 * Source rows, for auditing:
 *   Sharing boat, sunrise    1 / 2-3 / 4-5 / >5      150k / 125k / 100k / 75k
 *   Private boat, sunrise    1 / 2 / 3 / 4 / >4      350k / 250k / 200k / 175k / 150k
 *   Private boat, all        1 / 2 / 3 / 4 / >4      550k / 400k / 350k / 300k / 275k
 *   Private boat, snorkel    1-2 / >2               150k / 100k        (1 hour)
 *   Private boat, swim       1-2 / >2               125k / 100k
 *
 * The sharing row is deliberately NOT transcribed as tiers. Its bands count
 * everyone on the boat, not everyone in your booking, and the boat is filled
 * by strangers sold to separately, so the band a guest lands in is decided
 * after they have paid. The open trip is sold at one guaranteed rate, 75k, the
 * price of a full boat: coming alone costs the same as coming with nine
 * friends, and a morning that fails to fill is the operator's shortfall.
 * Private boats keep their tiers: there the party size really is the boat.
 *
 * The printed sheet gives no duration for the swim, so 2 hours is our reading:
 * the run out to the pods is the same run the sunrise trip makes.
 */

const t = (id: string, en: string): LocalizedText => ({ id, en });

const ticket = t("Tiket Dolphin Watching Lovina", "Lovina Dolphin Watching Ticket");
const snorkelGear = t("Perlengkapan snorkeling", "Snorkelling equipment");
const privateBoat = t("Kapal pribadi untuk rombonganmu", "Private boat for your group");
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

export const seedCatalog: Catalog = {
  packages: [
    {
      id: "sharing-sunrise",
      boat: "sharing",
      durationMinutes: 120,
      name: t("Dolphin Watching & Sunrise", "Dolphin Watching & Sunrise"),
      blurb: t(
        "Pilihan hemat untuk menikmati pengalaman dolphin watching dan matahari terbit bersama wisatawan lainnya. Cocok untuk kamu yang bepergian sendiri maupun bersama teman.",
        "A great value choice to enjoy dolphin watching and sunrise together with fellow travellers. Perfect whether you travel solo or with friends.",
      ),
      highlights: sharedHighlights,
      tiers: [{ minPax: 1, maxPax: null, pricePerPersonIdr: 75_000 }],
      includes: [ticket, captain, lifeJacket, coffeeBreak],
      excludes: [],
      activities: ["sunrise", "dolphins"],
      photoUrl: null,
      sortOrder: 10,
      isActive: true,
    },
    {
      id: "private-sunrise",
      boat: "private",
      durationMinutes: 120,
      name: t("Dolphin Watching & Sunrise", "Dolphin Watching & Sunrise"),
      blurb: t(
        "Kapal khusus untuk rombonganmu, dengan rangkaian trip serupa open trip: menikmati matahari terbit dan kawanan lumba-lumba.",
        "A private boat dedicated to your group, following the same morning trip: sunrise and wild dolphins.",
      ),
      highlights: privateHighlights,
      tiers: [
        { minPax: 1, maxPax: 1, pricePerPersonIdr: 350_000 },
        { minPax: 2, maxPax: 2, pricePerPersonIdr: 250_000 },
        { minPax: 3, maxPax: 3, pricePerPersonIdr: 200_000 },
        { minPax: 4, maxPax: 4, pricePerPersonIdr: 175_000 },
        { minPax: 5, maxPax: null, pricePerPersonIdr: 150_000 },
      ],
      includes: [ticket, ...privateComforts],
      excludes: [meal],
      activities: ["sunrise", "dolphins"],
      photoUrl: null,
      sortOrder: 20,
      isActive: true,
    },
    {
      id: "private-all",
      boat: "private",
      durationMinutes: 180,
      name: t("All Activities", "All Activities"),
      blurb: t(
        "Paket paling lengkap. Matahari terbit, lumba-lumba, berenang, snorkeling di karang, dengan kapal pribadi untuk rombonganmu.",
        "The complete morning package: sunrise, dolphins, swimming, snorkelling over the reef, with a private boat for your group.",
      ),
      highlights: privateHighlights,
      tiers: [
        { minPax: 1, maxPax: 1, pricePerPersonIdr: 550_000 },
        { minPax: 2, maxPax: 2, pricePerPersonIdr: 400_000 },
        { minPax: 3, maxPax: 3, pricePerPersonIdr: 350_000 },
        { minPax: 4, maxPax: 4, pricePerPersonIdr: 300_000 },
        { minPax: 5, maxPax: null, pricePerPersonIdr: 275_000 },
      ],
      includes: [ticket, snorkelGear, ...privateComforts],
      excludes: [meal],
      activities: ["sunrise", "dolphins", "swim", "snorkeling"],
      photoUrl: null,
      sortOrder: 30,
      isActive: true,
    },
    {
      id: "private-swim",
      boat: "private",
      durationMinutes: 120,
      name: t("Swimming with Dolphins", "Swimming with Dolphins"),
      blurb: t(
        "Kapten mendekat perlahan, lalu kamu bisa turun ke air saat kawanan sudah tenang. Langsung menuju lumba-lumba dengan kapal pribadi.",
        "The captain approaches gently so you can enter the water once the pod settles. Straight to the dolphins on your private boat.",
      ),
      highlights: privateHighlights,
      tiers: [
        { minPax: 1, maxPax: 2, pricePerPersonIdr: 125_000 },
        { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
      ],
      includes: [ticket, ...privateComforts],
      excludes: [meal],
      activities: ["dolphins", "swim"],
      photoUrl: null,
      sortOrder: 40,
      isActive: true,
    },
    {
      id: "private-snorkeling",
      boat: "private",
      durationMinutes: 60,
      name: t("Snorkeling at the Coral Reef", "Snorkeling at the Coral Reef"),
      blurb: t(
        "Satu jam di karang terbaik Lovina, perlengkapan snorkeling sudah termasuk. Trip santai bersama rombonganmu.",
        "An hour over Lovina's best coral reef, with snorkelling equipment included. A relaxed private trip for your group.",
      ),
      highlights: privateHighlights,
      tiers: [
        { minPax: 1, maxPax: 2, pricePerPersonIdr: 150_000 },
        { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
      ],
      includes: [ticket, snorkelGear, ...privateComforts],
      excludes: [meal],
      activities: ["snorkeling"],
      photoUrl: null,
      sortOrder: 50,
      isActive: true,
    },
  ],

  /*
    Two of these come straight from the printed price list. The other two are
    extras the client asked for but never published a rate for, so they are
    flagged `estimated` and surfaced in the UI as "confirm on WhatsApp".
  */
  addOns: [
    {
      id: "snorkeling",
      name: t("Snorkeling di Karang", "Snorkelling over the Reef"),
      blurb: t(
        "Satu jam di karang terbaik Lovina, alat sudah termasuk.",
        "One hour over Lovina's best reef, equipment included.",
      ),
      photoUrl: null,
      icon: "Fish",
      pricing: {
        kind: "tiered",
        tiers: [
          { minPax: 1, maxPax: 2, pricePerPersonIdr: 150_000 },
          { minPax: 3, maxPax: null, pricePerPersonIdr: 100_000 },
        ],
      },
      estimated: false,
      boats: ["private"],
      coversActivity: "snorkeling",
      sortOrder: 10,
      isActive: true,
    },
    {
      id: "underwater-camera",
      name: t("Sewa Kamera Underwater atau GoPro", "Underwater Camera or GoPro Rental"),
      blurb: t(
        "Satu kamera untuk satu kapal. Hasil fotonya kami kirim setelah trip.",
        "One camera per boat. We send you the files after the trip.",
      ),
      photoUrl: null,
      icon: "Camera",
      pricing: { kind: "flat", priceIdr: 150_000 },
      estimated: true,
      boats: ["sharing", "private"],
      sortOrder: 20,
      isActive: true,
    },
    {
      id: "breakfast",
      name: t("Paket Sarapan", "Breakfast Package"),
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
    Lead times are driving time from each area to Lovina plus a short buffer.
    Surcharges cover the driver, and are charged once per booking rather than
    per person. Areas beyond Singaraja are our estimate pending the client's
    own transport rate card.
  */
  pickups: [
    { id: "lovina", name: "Lovina", photoUrl: null, leadMinutes: 15, surchargeIdr: 0, estimated: false, sortOrder: 10, isActive: true },
    { id: "kalibukbuk", name: "Kalibukbuk", photoUrl: null, leadMinutes: 15, surchargeIdr: 0, estimated: false, sortOrder: 20, isActive: true },
    { id: "singaraja", name: "Singaraja", photoUrl: null, leadMinutes: 30, surchargeIdr: 0, estimated: false, sortOrder: 30, isActive: true },
    { id: "seririt", name: "Seririt", photoUrl: null, leadMinutes: 35, surchargeIdr: 100_000, estimated: true, sortOrder: 40, isActive: true },
    { id: "munduk", name: "Munduk", photoUrl: null, leadMinutes: 60, surchargeIdr: 200_000, estimated: true, sortOrder: 50, isActive: true },
    { id: "bedugul", name: "Bedugul", photoUrl: null, leadMinutes: 90, surchargeIdr: 300_000, estimated: true, sortOrder: 60, isActive: true },
    { id: "ubud", name: "Ubud", photoUrl: null, leadMinutes: 180, surchargeIdr: 600_000, estimated: true, sortOrder: 70, isActive: true },
    { id: "canggu", name: "Canggu & Seminyak", photoUrl: null, leadMinutes: 210, surchargeIdr: 700_000, estimated: true, sortOrder: 80, isActive: true },
    { id: "kuta", name: "Kuta & Bandara", photoUrl: null, leadMinutes: 225, surchargeIdr: 750_000, estimated: true, sortOrder: 90, isActive: true },
  ],
};
