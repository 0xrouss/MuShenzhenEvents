import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The development badge overlaps the phone navigation.
  devIndicators: false,
  images: {
    remotePatterns: [
      new URL("https://images.lumacdn.com/uploads/**"),
      new URL("https://images.lumacdn.com/api-uploads/**"),
      new URL("https://images.lumacdn.com/event-social/**"),
      new URL("https://datastore.sola.day/**"),
    ],
    maximumRedirects: 0,
  },
};

export default nextConfig;
