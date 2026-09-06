/**
 * Contact details, taken from the live site at dolphinlovinadewata.vercel.app.
 * The WhatsApp number is in international format with no plus sign, which is
 * the format wa.me expects.
 */
export const site = {
  name: "Dolphin Lovina Dewata",
  shortName: "Lovina Dewata",
  whatsappNumber: "6282320203178",
  instagramUrl: "https://www.instagram.com/dolphinlovinadewata/",
  tiktokUrl: "https://www.tiktok.com/@dolphinlovinadewata",
  meetingPoint: "Dolphin Lovina Dewata, Lovina, Buleleng, Bali",
  /* Points at the operator's own pin, not at Lovina beach in general, so the
     tap lands on the place a driver can be sent to. */
  meetingPointMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dolphin+Lovina+Dewata",
  googleReviewsUrl: "https://maps.google.com/?q=Dolphin+Lovina+Dewata",
  reviewCount: 21,
  reviewRating: 5,
  /** Departure slots the client offers on a private boat. */
  departureSlots: ["06.00", "08.30"],
  /**
   * The fallback rate, not the rate the site normally uses.
   *
   * lib/rates.ts fetches the live figure and that is what every dollar price
   * on the page is built from. This value is only reached if that call fails,
   * so it wants to be roughly current rather than exact. Every booking is
   * settled in rupiah at the meeting point, so no dollar figure is ever
   * actually charged.
   */
  usdRate: Number(process.env.NEXT_PUBLIC_USD_RATE ?? 17_700),
  /** Canonical origin, used for metadataBase, hreflang and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dolphinlovinadewata.vercel.app",
} as const;
