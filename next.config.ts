import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Set the root to prevent Next.js from climbing up to the Desktop folder
    root: __dirname,
  },
};

export default nextConfig;
