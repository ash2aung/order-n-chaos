import type { NextConfig } from "next";

// GitHub Pages serves the game from ash2aung.me/order-n-chaos as plain files.
// Vercel builds it without PAGES, at the root of its own address.
const pages = process.env.PAGES === "1";

const nextConfig: NextConfig = {
  reactCompiler: true,
  ...(pages && { output: "export", basePath: "/order-n-chaos", trailingSlash: true }),
};

export default nextConfig;
