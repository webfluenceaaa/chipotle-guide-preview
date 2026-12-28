import { NextResponse } from "next/server";
import { adsConfig } from "@/config/ads";

/**
 * IAB-compliant /ads.txt endpoint.
 * - Serves the valid Google AdSense publisher record when NEXT_PUBLIC_ADSENSE_CLIENT_ID is set.
 * - Returns HTTP 404 (per IAB ads.txt spec) while AdSense is not yet configured, avoiding
 *   malformed-file crawler warnings before approval.
 */
export async function GET() {
  if (!adsConfig.publisherId) {
    return new NextResponse("ads.txt non configuré (AdSense inactif)\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  const body = `google.com, ${adsConfig.publisherId}, DIRECT, f08c47fec0942fa0\n`;
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
