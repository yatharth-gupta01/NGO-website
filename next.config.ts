import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: false,
    qualities: [75, 90],
  },
};

export default nextConfig;
