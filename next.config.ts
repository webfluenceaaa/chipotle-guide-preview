import type { NextConfig } from "next";
import { getNextRedirects } from "./src/config/redirects";

const isGhPages = process.env.GITHUB_PAGES === "true";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  ...(isGhPages ? { output: "export", trailingSlash: true } : { trailingSlash: false }),
  ...(isGhPages && basePath ? { basePath } : {}),
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isGhPages
    ? {}
    : {
        async redirects() {
          return getNextRedirects();
        },
        async headers() {
          return [
            {
              source: "/images/(.*)",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
            {
              source: "/(.*)",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
                { key: "X-XSS-Protection", value: "1; mode=block" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
