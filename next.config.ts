import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/members",
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["genova-church-ui"],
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
