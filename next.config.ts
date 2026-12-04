import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.shiksho.co",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
