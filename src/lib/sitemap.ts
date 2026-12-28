import { toAbsoluteUrl, routes } from "@/config/routes";
import { getSitemapEntriesBySegment, type SitemapEntry } from "@/content/registry";

export const SITEMAP_SEGMENTS = ["pages", "categories", "products", "articles"] as const;
export type SitemapSegment = (typeof SITEMAP_SEGMENTS)[number];

const MAX_URLS_PER_SITEMAP = 50000;
const MAX_BYTES_PER_SITEMAP = 50 * 1024 * 1024; // 50 MB uncompressed

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function latestLastmod(entries: SitemapEntry[]): string {
  if (entries.length === 0) return "2026-12-15";
  return entries.reduce((max, entry) => (entry.lastmod > max ? entry.lastmod : max), entries[0].lastmod);
}

/**
 * Generates a valid XML Sitemap Index referencing only non-empty segmented sitemaps.
 * Omits changefreq/priority per Google Search Central best practices.
 */
export function buildSitemapIndexXml(): string {
  const rows: string[] = [];

  for (const segment of SITEMAP_SEGMENTS) {
    const entries = getSitemapEntriesBySegment(segment);
    if (entries.length === 0) continue;
    const loc = escapeXml(toAbsoluteUrl(routes.sitemapSegment(segment)));
    const lastmod = escapeXml(latestLastmod(entries));
    rows.push(`  <sitemap>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`);
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows,
    "</sitemapindex>",
  ].join("\n");
}

/**
 * Generates a deterministic XML urlset for a given content segment,
 * enforcing Google's 50,000 URL and 50 MB uncompressed protocol limits.
 */
export function buildSegmentSitemapXml(segment: SitemapSegment): string {
  const entries = getSitemapEntriesBySegment(segment);
  if (entries.length > MAX_URLS_PER_SITEMAP) {
    throw new Error(`Sitemap "${segment}" dépasse la limite de ${MAX_URLS_PER_SITEMAP} URL.`);
  }

  const urls = entries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.url)}</loc>\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n  </url>`
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
  ].join("\n");

  const byteSize = Buffer.byteLength(xml, "utf8");
  if (byteSize > MAX_BYTES_PER_SITEMAP) {
    throw new Error(`Sitemap "${segment}" dépasse la limite de 50 Mo non compressés.`);
  }

  return xml;
}
