import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://images.lumacdn.com/uploads/**"),
      new URL("https://images.lumacdn.com/event-social/**"),
      new URL("https://datastore.sola.day/**"),
    ],
    maximumRedirects: 0,
  },
};

export default nextConfig;
