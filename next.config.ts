import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Article media (featured images, gallery, avatars) is served by the
    // external Adagio backend; only that host may be optimized by next/image.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.adagiostyle.ir",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
