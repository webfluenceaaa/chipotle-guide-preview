# Standard de création de nouvelles pages — Chipotle Guide

Ce document définit les règles **obligatoires** que tout développeur (humain ou agent IA) doit respecter lors de l’ajout d’une nouvelle page sur **Chipotle Guide**. Aucune nouvelle page ne doit rompre la cohérence architecturale, visuelle, SEO ou performance du site.

---

## 1. Choisir le bon modèle (respect de l’architecture existante)

N’ajoutez une nouvelle route dans `src/app/` **que si** la page ne correspond à aucun type de contenu déjà modélisé :

| Type de contenu à ajouter | Fichier source unique à modifier | Génération URL / Sitemap / JSON-LD |
| --- | --- | --- |
| **Nouvel article / guide** | `src/content/articles.ts` | Automatique (`/guides/<slug>`, `Article` + `BreadcrumbList` + `FAQPage`, `/sitemaps/articles.xml`) |
| **Nouvel ingrédient / produit** | `src/content/products.ts` + image WebP unique `public/images/products/<slug>.webp` | Automatique (`/elements/<slug>`, `MenuItem` + comparatif groupe + `FAQPage`, `/sitemaps/products.xml`) |
| **Nouvelle sous-catégorie** | `src/content/categories.ts` + briefing dans `src/content/subcategory-guides.ts` | Automatique (`/<cat>/<subcat>`, `CollectionPage` + `FAQPage`, `/sitemaps/categories.xml`) |
| **Nouvelle catégorie pilier** | `src/content/categories.ts` | Automatique (`/<slug>`, `CollectionPage` + `FAQPage`, `/sitemaps/categories.xml`) |
| **Nouvelle page statique / outil** | `src/app/<slug>/page.tsx` + `src/config/routes.ts` (`RESERVED_TOP_LEVEL_SLUGS` + `routes`) + `src/content/pages.ts` | Enregistrée dans `/sitemaps/pages.xml` et contrôlée automatiquement par `npm run validate` |

---

## 2. Checklist obligatoire des 11 exigences (chaque nouvelle page)

1. **Architecture existante** : Server Component par défaut (`"use client"` réservé uniquement aux îlots interactifs indispensables), données validées par Zod dans `src/content/`.
2. **Design system établi** : utiliser les tokens de `src/app/globals.css` (`bg-bg`, `text-ink`, `text-ink-muted`, `text-primary`, `text-secondary`, `.site-container`, `.editorial-card`, `.fluid-page-title`, `.fluid-section-title`, `.table-scroll`, `.cv-auto`). Zéro dépendance UI ou CSS externe supplémentaire.
3. **Structure d’URL propre** : minuscules ASCII kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), sans slash final, sans collision avec `RESERVED_TOP_LEVEL_SLUGS` (`src/config/routes.ts`).
4. **Métadonnées SEO uniques** : utiliser systématiquement `buildPageMetadata(...)` (`src/lib/seo.ts`) avec un `<title>` unique (≤ 68 caractères, sans dupliquer `Chipotle Guide`) et une méta-description unique (100 à 168 caractères).
5. **Hiérarchie des titres & contenu détaillé** : exactement **1 `<h1>`**, suivi de `<h2>` et `<h3>` logiques (zéro saut `H1 → H3`). Contenu original, factuel, comparatif lorsque pertinent, sans remplissage ni sur-optimisation de mots-clés.
6. **Images optimisées** : format **WebP/AVIF uniquement** dans `public/images/` (ou `public/images/products/` pour un produit unique 1:1), texte `alt` descriptif (≥ 15 car.), `priority` + `fetchPriority="high"` uniquement sur l’image LCP au-dessus de la ligne de flottaison, `loading="lazy"` + `decoding="async"` ailleurs.
7. **Maillage interne & ancres descriptives** : inclure `<Breadcrumbs />` (hors accueil) + des liens internes contextuels vers les pages, guides, sous-catégories et outils associés avec des textes d’ancrage naturels et explicites (jamais « cliquez ici », « voir plus » ou URL brute). Aucune page importante ne doit rester isolée.
8. **Données structurées Schema.org (JSON-LD)** : injecter via `<JsonLd />` le schéma adapté au contenu réel (`Article`, `MenuItem`, `CollectionPage`/`ItemList`, `WebApplication`, `WebPage`/`AboutPage`/`ContactPage`, `BreadcrumbList`, `FAQPage`). Ne jamais inventer d’avis ni de notes.
9. **Indexation & règles techniques** : URL canonique exacte (`toAbsoluteUrl`), enregistrement automatique dans `/sitemaps/*.xml`, aucun `noindex` accidentel, `export const dynamicParams = false` sur toute route dynamique (vrais HTTP 404).
10. **Adaptation multi-écrans & accessibilité** : mobile 320 px → Smart TV 4K sans débordement horizontal, zones tactiles ≥ 44 px, tableaux dans `.table-scroll`, focus clavier/télécommande visible.
11. **Performance & compatibilité AdSense** : zéro script bloquant, FAQ en `<details>`/`<summary>` 0-JS (`<FaqAccordion />`), et aucun `<AdSlot />` sur les pages légales, informatives ou de contact.

---

## 3. Commandes de validation obligatoires avant livraison

Exécutez systématiquement ces deux commandes après toute création ou modification de page :

```bash
# 1. Validation statique (architecture, SEO, WebP, FAQ, JSON-LD, maillage, AdSense) + TypeScript + ESLint + Build
npm run check:all

# 2. Audit complet en direct de 100 % des URL du sitemap (HTTP 200, titres, H1-H3, images, liens internes, JSON-LD)
npm run audit:live
```
