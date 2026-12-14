import type { NextConfig } from "next";

// GitHub Pages viser siden under /portfolio. Lokalt ligger den på roten.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Statiske filer i out/, som GitHub Pages kan vise uten server.
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
