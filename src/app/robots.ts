import type { MetadataRoute } from "next";
import { toAbsoluteUrl, routes } from "@/config/routes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
    ],
    sitemap: toAbsoluteUrl(routes.sitemapIndex()),
  };
}
