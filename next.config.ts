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
  images: {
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
