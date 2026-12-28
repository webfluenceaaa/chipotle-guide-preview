/**
 * Centralized site configuration — single source of truth for identity,
 * preferred canonical origin, navigation pillars, and legal notices.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://chipotle-guide.example";

/** Normalized HTTPS origin with no trailing slash. */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

/** Optional basePath (e.g. "/Chipotle-guide") for GitHub Pages subpath hosting. */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "").replace(/\/+$/, "");

/** Prefixes root-relative static assets with BASE_PATH when deployed under a subpath. */
export function withBasePath(assetPath: string): string {
  if (!assetPath || !assetPath.startsWith("/") || !BASE_PATH) return assetPath;
  if (assetPath.startsWith(`${BASE_PATH}/`) || assetPath === BASE_PATH) return assetPath;
  return `${BASE_PATH}${assetPath}`;
}

export const siteConfig = {
  name: "Chipotle Guide",
  shortName: "Chipotle Guide",
  tagline: "Menu, prix US, calculateur de calories & astuces du menu secret",
  description:
    "Guide indépendant en français du menu Chipotle aux États-Unis : grille des prix actualisée en dollars ($), calculateur interactif de calories et macros, menu secret, régimes spéciaux et recettes maison.",
  url: SITE_URL,
  locale: "fr_FR",
  language: "fr",
  currency: "USD" as const,
  currencySymbol: "$",
  dataLastUpdated: "2026-12-15",
  contactEmail: "contact@chipotle-guide.example",
  disclaimer:
    "Site guide indépendant non affilié, non sponsorisé et non approuvé par Chipotle Mexican Grill.",
  priceDisclaimer:
    "Prix indicatifs moyens constatés aux États-Unis en dollars (USD), hors taxes locales. Les tarifs et valeurs nutritionnelles peuvent varier selon le restaurant, la région et les portions servies.",
  /** Primary navigation strictly limited to 4 core pillars per project spec. */
  mainNav: [
    { label: "Menu & Prix", href: "/menu-et-prix" },
    { label: "Nutrition & Macros", href: "/nutrition-et-calculateur" },
    { label: "Hacks & Menu Secret", href: "/menu-secret-et-astuces" },
    { label: "Régimes & Allergènes", href: "/regimes-speciaux-et-allergenes" },
  ] as const,
  primaryCta: {
    label: "Calculateur de Calories",
    href: "/calculateur-calories",
  },
  footerTools: [
    { label: "Calculateur de Calories & Macros", href: "/calculateur-calories" },
    { label: "Grille des Prix US ($)", href: "/prix" },
    { label: "Le Guide du Menu Secret", href: "/menu-secret" },
    { label: "Recettes Maison (Copycat)", href: "/recettes-maison" },
    { label: "À propos & Méthodologie", href: "/a-propos" },
  ] as const,
  footerLegal: [
    { label: "Mentions légales & Avertissements", href: "/mentions-legales" },
    { label: "Conditions générales d'utilisation", href: "/conditions-generales-utilisation" },
    { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
    { label: "Politique relative aux cookies", href: "/politique-de-cookies" },
    { label: "Contact", href: "/contact" },
  ] as const,
} as const;
