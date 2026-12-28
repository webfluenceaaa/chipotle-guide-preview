"use client";

import { useEffect, useRef } from "react";
import type { AdFormat } from "@/config/ads";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export function AdSenseUnit({
  clientId,
  slotId,
  format,
}: {
  clientId: string;
  slotId: string;
  format: AdFormat;
}) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current || !clientId || !slotId) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Silently ignore if blocked by browser privacy extensions
    }
  }, [clientId, slotId]);

  const adFormatAttr = format === "in-article" ? "fluid" : "auto";
  const adLayoutAttr = format === "in-article" ? "in-article" : undefined;

  return (
    <ins
      className="adsbygoogle block w-full overflow-hidden"
      style={{ display: "block" }}
      data-ad-client={clientId}
      data-ad-slot={slotId}
      data-ad-format={adFormatAttr}
      data-ad-layout={adLayoutAttr}
      data-full-width-responsive={format === "sidebar" ? "false" : "true"}
    />
  );
}
