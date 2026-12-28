/**
 * Centralized permanent (301) redirect registry.
 * Keep legacy URLs here when routes evolve so SEO equity is preserved
 * without chains or loops (verified automatically by scripts/validate-site.ts).
 */
export interface RedirectRule {
  source: string;
  destination: string;
  permanent: boolean;
  reason: string;
}

export const redirectRules: readonly RedirectRule[] = [
  {
    source: "/calculateur",
    destination: "/calculateur-calories",
    permanent: true,
    reason: "Alias court vers l'URL canonique du calculateur de calories",
  },
  {
    source: "/menu",
    destination: "/menu-et-prix",
    permanent: true,
    reason: "Alias court vers le hub principal Menu & Prix",
  },
  {
    source: "/nutrition",
    destination: "/nutrition-et-calculateur",
    permanent: true,
    reason: "Alias court vers le hub Nutrition & Macros",
  },
  {
    source: "/hacks",
    destination: "/menu-secret-et-astuces",
    permanent: true,
    reason: "Alias court vers le hub Hacks & Menu Secret",
  },
  {
    source: "/allergenes",
    destination: "/regimes-speciaux-et-allergenes",
    permanent: true,
    reason: "Alias court vers le hub Régimes & Allergènes",
  },
  {
    source: "/tarifs",
    destination: "/prix",
    permanent: true,
    reason: "Redirection sémantique vers la grille complète des prix US",
  },
] as const;

export function getNextRedirects() {
  return redirectRules.map(({ source, destination, permanent }) => ({
    source,
    destination,
    statusCode: permanent ? 301 : 302,
  }));
}
