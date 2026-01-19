import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client"],
  typescript: {
    ignoreBuildErrors: false,
  },
  // Basic optimization for Vercel
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
