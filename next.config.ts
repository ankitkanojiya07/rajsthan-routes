import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The content plan uses trailing slashes in every URL (/destinations/jaipur/).
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 2000],
  },
  poweredByHeader: false,
};

export default nextConfig;
