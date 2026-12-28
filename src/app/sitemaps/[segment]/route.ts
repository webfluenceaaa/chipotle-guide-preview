import {
  buildSegmentSitemapXml,
  SITEMAP_SEGMENTS,
  type SitemapSegment,
} from "@/lib/sitemap";

export const dynamic = "force-static";

export function generateStaticParams() {
  return SITEMAP_SEGMENTS.map((segment) => ({ segment: `${segment}.xml` }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ segment: string }> }
) {
  const { segment: rawSegment } = await context.params;
  const cleanSegment = rawSegment.replace(/\.xml$/i, "") as SitemapSegment;

  if (!SITEMAP_SEGMENTS.includes(cleanSegment)) {
    return new Response("Sitemap not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const xml = buildSegmentSitemapXml(cleanSegment);
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
