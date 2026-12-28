import { SITE_URL } from "@/config/site";

/**
 * Reserved top-level path segments that dynamic categories cannot collide with.
 */
export const RESERVED_TOP_LEVEL_SLUGS = new Set([
  "api",
  "sitemaps",
  "sitemap.xml",
  "robots.txt",
  "ads.txt",
  "calculateur-calories",
  "prix",
  "menu-secret",
  "a-propos",
  "mentions-legales",
  "politique-de-confidentialite",
  "conditions-generales-utilisation",
  "politique-de-cookies",
  "contact",
  "guides",
  "elements",
  "images",
  "_next",
  "favicon.ico",
]);

/** Validates slug format: lowercase ASCII letters, digits, and single hyphens. */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

/** Ensures a relative path follows the no-trailing-slash lowercase policy. */
export function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "").toLowerCase();
}

/** Converts a relative route into an absolute HTTPS canonical URL. */
export function toAbsoluteUrl(path: string): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export const routes = {
  home: () => "/",
  calculator: () => "/calculateur-calories",
  prices: () => "/prix",
  secretMenu: () => "/menu-secret",
  about: () => "/a-propos",
  legal: () => "/mentions-legales",
  privacy: () => "/politique-de-confidentialite",
  terms: () => "/conditions-generales-utilisation",
  cookies: () => "/politique-de-cookies",
  contact: () => "/contact",
  category: (categorySlug: string) => normalizePath(`/${categorySlug}`),
  subcategory: (categorySlug: string, subcategorySlug: string) =>
    normalizePath(`/${categorySlug}/${subcategorySlug}`),
  product: (productSlug: string) => normalizePath(`/elements/${productSlug}`),
  article: (articleSlug: string) => normalizePath(`/guides/${articleSlug}`),
  sitemapIndex: () => "/sitemap.xml",
  sitemapSegment: (segment: "pages" | "categories" | "products" | "articles") =>
    `/sitemaps/${segment}.xml`,
} as const;
