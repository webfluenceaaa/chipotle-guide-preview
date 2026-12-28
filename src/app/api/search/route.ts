import { NextResponse } from "next/server";
import { getSearchIndex } from "@/content/registry";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();

  if (q.length > 100) {
    return NextResponse.json({ error: "Requête trop longue (100 caractères max)." }, { status: 400 });
  }

  const cacheHeaders = {
    "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
  };

  const docs = getSearchIndex();
  if (q.length < 2) {
    return NextResponse.json({ results: docs.slice(0, 6) }, { status: 200, headers: cacheHeaders });
  }

  const results = docs
    .filter((d) => `${d.title} ${d.subtitle} ${d.keywords}`.toLowerCase().includes(q))
    .slice(0, 12);

  return NextResponse.json(
    { query: q, count: results.length, results },
    { status: 200, headers: cacheHeaders }
  );
}
