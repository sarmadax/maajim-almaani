import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const isVercel = process.env.VERCEL === '1';
const basePath = isGitHubPages ? '/maajim-almaani' : '';

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: !isVercel && !isGitHubPages,
  partialPrefetching: !isVercel && !isGitHubPages,
  output: isVercel || isGitHubPages ? 'export' : undefined,
  images: {
    unoptimized: isVercel || isGitHubPages,
  },
  basePath: basePath,
  assetPrefix: basePath,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
