/**
 * Centralized Google AdSense readiness configuration.
 *
 * Design principles (Google Publisher Policies & Core Web Vitals):
 * - Disabled by default until a valid `NEXT_PUBLIC_ADSENSE_CLIENT_ID` (`ca-pub-...`)
 *   is configured AND consent management is ready (`NEXT_PUBLIC_ADSENSE_CONSENT_READY=true`).
 * - Zero placeholder boxes or third-party scripts are rendered for visitors before activation.
 * - Optional `NEXT_PUBLIC_ADS_PREVIEW=true` enables non-clickable layout preview frames
 *   for QA verification of reserved spacing and responsiveness.
 */

export type AdFormat = "horizontal" | "in-article" | "sidebar";

export type AdPlacementId =
  | "home-between-sections"
  | "home-before-faq"
  | "article-mid-content"
  | "article-sidebar"
  | "category-in-content"
  | "product-in-content"
  | "tool-below-calculator"
  | "tool-below-prices"
  | "secret-menu-in-content";

export interface AdPlacementSpec {
  id: AdPlacementId;
  label: string;
  format: AdFormat;
  /** Tailwind min-height classes reserving space to prevent CLS once activated. */
  minHeightClass: string;
  /** Whether the slot is reserved exclusively for wide desktop viewports. */
  desktopOnly?: boolean;
  /** Optional AdSense data-ad-slot ID provided via environment variables. */
  slotId: string;
}

const rawClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? "";
const isValidClientId = /^ca-pub-\d{16}$/.test(rawClientId);
const consentReady = process.env.NEXT_PUBLIC_ADSENSE_CONSENT_READY === "true";
const previewMode = process.env.NEXT_PUBLIC_ADS_PREVIEW === "true";

export const adsConfig = {
  /** Full AdSense client ID (e.g. "ca-pub-1234567890123456"), or empty if unset. */
  clientId: isValidClientId ? rawClientId : "",
  /** Numeric publisher ID for ads.txt (e.g. "pub-1234567890123456"), or empty if unset. */
  publisherId: isValidClientId ? rawClientId.replace(/^ca-/, "") : "",
  /** True only when a valid publisher ID AND CMP consent readiness flag are explicitly enabled. */
  enabled: isValidClientId && consentReady,
  /** Developer/QA layout preview mode (never active in normal production). */
  previewMode,
  /**
   * Routes strictly excluded from any ad placement per Google Publisher Policies
   * (legal, privacy, cookies, terms, contact, about, error pages).
   */
  excludedPaths: [
    "/a-propos",
    "/contact",
    "/mentions-legales",
    "/conditions-generales-utilisation",
    "/politique-de-confidentialite",
    "/politique-de-cookies",
  ] as const,
} as const;

export const AD_PLACEMENTS: Record<AdPlacementId, AdPlacementSpec> = {
  "home-between-sections": {
    id: "home-between-sections",
    label: "Bannière responsive — Accueil (entre piliers et produits)",
    format: "horizontal",
    minHeightClass: "min-h-[100px] sm:min-h-[90px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_TOP ?? "",
  },
  "home-before-faq": {
    id: "home-before-faq",
    label: "Bloc responsive — Accueil (avant FAQ)",
    format: "in-article",
    minHeightClass: "min-h-[250px] sm:min-h-[120px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_BOTTOM ?? "",
  },
  "article-mid-content": {
    id: "article-mid-content",
    label: "In-Article responsive — Milieu de guide",
    format: "in-article",
    minHeightClass: "min-h-[250px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_MID ?? "",
  },
  "article-sidebar": {
    id: "article-sidebar",
    label: "Colonne latérale fixe (300×250 / 300×600) — Guides desktop",
    format: "sidebar",
    minHeightClass: "min-h-[250px]",
    desktopOnly: true,
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_SIDEBAR ?? "",
  },
  "category-in-content": {
    id: "category-in-content",
    label: "Bannière responsive — Page catégorie",
    format: "horizontal",
    minHeightClass: "min-h-[100px] sm:min-h-[90px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_CATEGORY ?? "",
  },
  "product-in-content": {
    id: "product-in-content",
    label: "Bannière responsive — Fiche produit (après nutrition)",
    format: "horizontal",
    minHeightClass: "min-h-[100px] sm:min-h-[90px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_PRODUCT ?? "",
  },
  "tool-below-calculator": {
    id: "tool-below-calculator",
    label: "Bannière responsive — Sous le calculateur (avant FAQ)",
    format: "horizontal",
    minHeightClass: "min-h-[100px] sm:min-h-[90px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_CALCULATOR ?? "",
  },
  "tool-below-prices": {
    id: "tool-below-prices",
    label: "Bannière responsive — Sous la grille des prix (avant FAQ)",
    format: "horizontal",
    minHeightClass: "min-h-[100px] sm:min-h-[90px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_PRICES ?? "",
  },
  "secret-menu-in-content": {
    id: "secret-menu-in-content",
    label: "Bannière responsive — Page Menu Secret",
    format: "horizontal",
    minHeightClass: "min-h-[100px] sm:min-h-[90px]",
    slotId: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SECRET_MENU ?? "",
  },
};
