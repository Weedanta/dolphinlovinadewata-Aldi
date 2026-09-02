import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * The web app manifest, which is what an Android launcher reads when someone
 * adds the site to their home screen. Without it Chrome falls back to the
 * favicon on a white square, which is not the brand.
 *
 * start_url is the bare root rather than a locale, because proxy.ts is what
 * decides which of the two a given visitor lands on.
 *
 * The maskable icon is a separate file from the ordinary one: a launcher crops
 * a maskable icon to its own shape, so the mark in that file sits well inside
 * the safe zone while the paper ground runs to the edge.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description:
      "Dolphin tour dari Pantai Lovina, Bali Utara. Open trip dan private trip, dijalankan langsung oleh keluarga nelayan Lovina.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2ea",
    theme_color: "#04182e",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/brand/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
