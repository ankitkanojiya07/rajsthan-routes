import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The content plan uses trailing slashes in every URL (/destinations/jaipur/).
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 88],
    deviceSizes: [640, 828, 1080, 1280, 1600, 2000, 2560, 2880],
  },
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/terms-and-cancellation", destination: "/terms-and-conditions/", permanent: true }];
  },
};

export default nextConfig;
