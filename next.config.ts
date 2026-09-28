import type { NextConfig } from "next";

/*
  Package photos live in a public Supabase Storage bucket, so next/image has to
  be told that host is allowed. The pattern is pinned to that one bucket path
  rather than the whole host.
*/
const supabaseHost = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : "ksoiuhsujrkpdqqsjzez.supabase.co";

const nextConfig: NextConfig = {
  experimental: {
    /*
      The stylesheet is about 15 KB, so it goes into the HTML instead of being a
      separate request the first paint has to wait for. Lighthouse flagged it
      as the one render-blocking request on the home page.
    */
    inlineCss: true,
  },
  images: {
    /*
      AVIF first. At the same visual quality it is roughly a third smaller than
      WebP, which is what lets the home hero ask for quality 90 and still ship
      fewer bytes than it did at the default 75. Browsers without AVIF get WebP.
    */
    formats: ["image/avif", "image/webp"],
    // Next 16 rejects any quality not listed here. 75 is the default; 90 is the hero.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: supabaseHost,
        pathname: "/storage/v1/object/public/package-photos/**",
      },
    ],
  },
};

export default nextConfig;
