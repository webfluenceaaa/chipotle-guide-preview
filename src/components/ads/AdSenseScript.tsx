import Script from "next/script";
import { adsConfig } from "@/config/ads";

/**
 * Loads the Google AdSense script asynchronously (`lazyOnload`) ONLY when
 * both a valid publisher ID and consent management readiness are active.
 * Keeps FCP, LCP, and INP unaffected when inactive or active.
 */
export function AdSenseScript() {
  if (!adsConfig.enabled || !adsConfig.clientId) {
    return null;
  }

  return (
    <Script
      id="google-adsense-script"
      strategy="lazyOnload"
      async
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
        adsConfig.clientId
      )}`}
    />
  );
}
