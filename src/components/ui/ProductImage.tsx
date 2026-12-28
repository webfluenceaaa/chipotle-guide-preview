"use client";

import { useState } from "react";
import Image from "next/image";
import { withBasePath } from "@/config/site";

const FALLBACK_PRODUCT_IMAGE = "/images/products/fallback-product.webp";

interface ProductImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
  fill?: boolean;
}

/**
 * Reusable restaurant product photograph renderer with:
 * - Strict 1:1 square stability (zero CLS via fill or explicit dimensions)
 * - Automatic lazy loading below the fold (priority only when explicitly requested)
 * - Direct static fallback swap (unoptimized) if an asset ever fails to load
 */
export function ProductImage({
  src,
  alt,
  sizes,
  className = "object-cover",
  priority = false,
  width,
  height,
  fill = false,
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isFallback = !src || failedSrc === src;
  const effectiveSrc = withBasePath(isFallback ? FALLBACK_PRODUCT_IMAGE : src);

  const handleError = () => {
    if (src && failedSrc !== src) {
      setFailedSrc(src);
    }
  };

  if (fill) {
    return (
      <Image
        src={effectiveSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? undefined : "lazy"}
        decoding={priority ? "sync" : "async"}
        unoptimized={isFallback}
        onError={handleError}
        className={className}
      />
    );
  }

  return (
    <Image
      src={effectiveSrc}
      alt={alt}
      width={width ?? 800}
      height={height ?? 800}
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      loading={priority ? undefined : "lazy"}
      decoding={priority ? "sync" : "async"}
      unoptimized={isFallback}
      onError={handleError}
      className={className}
    />
  );
}
