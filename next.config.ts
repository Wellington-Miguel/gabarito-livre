import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/gh/Wellington-Miguel/fgv-scraping@main/**",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/Wellington-Miguel/fgv-scraping/**",
      },
    ],
  },
};

export default nextConfig;
