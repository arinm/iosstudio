import type { NextConfig } from "next";

const YEAR = 60 * 60 * 24 * 365;

const nextConfig: NextConfig = {
  // One 404 page for a site with several root layouts (one per language).
  experimental: { globalNotFound: true },
  async headers() {
    return ["shots", "wallpapers", "og", "clips"].map((folder) => ({
      source: `/${folder}/:file*`,
      headers: [{ key: "Cache-Control", value: `public, max-age=${folder === "wallpapers" ? YEAR : 60 * 60 * 24 * 7}` }],
    }));
  },
};

export default nextConfig;
