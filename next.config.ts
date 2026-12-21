import type { NextConfig } from "next";

// GitHub Pages serves the site under /<repo>, so the build sets NEXT_PUBLIC_BASE_PATH=/medi.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Lets a phone on the same Wi-Fi load the dev server (dev only, ignored in the static build).
  allowedDevOrigins: ["192.168.2.167", "*.local"],
};

export default nextConfig;
