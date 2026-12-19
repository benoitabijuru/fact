
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    turbopack: {
      ignoreIssue: [
        { path: /node_modules\/@uploadthing\/.*\.d\.cts$/ },
      ],
    },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "media.licdn.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
