import { RESERVED_TOP_LEVEL_SLUGS, isValidSlug, normalizePath, routes, toAbsoluteUrl } from "@/config/routes";
import { redirectRules } from "@/config/redirects";
import {
  ArticleSchema,
  CategorySchema,
  ProductItemSchema,
  SecretComboSchema,
  StaticPageMetaSchema,
  SubcategorySchema,
  type Article,
  type Category,
  type ProductItem,
  type SecretCombo,
  type StaticPageMeta,
  type Subcategory,
} from "./schemas";
import { rawCategories, rawSubcategories } from "./categories";
import { rawProducts } from "./products";
import { rawArticles } from "./articles";
import { rawStaticPages } from "./pages";
import { rawSecretCombos } from "./secret-menu";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface SitemapEntry {
  url: string;
  path: string;
  lastmod: string;
  segment: "pages" | "categories" | "products" | "articles";
}

export interface SearchDocument {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  kind: "Produit" | "Catégorie" | "Guide" | "Outil" | "Menu Secret";
  keywords: string;
}

/**
 * Validated, centralized Content & Route Registry.
 * Adding content to any source file automatically validates schemas, checks for
 * slug/ID/URL collisions, computes canonical URLs, breadcrumbs, related links,
 * search index documents, and XML sitemap entries.
 */
function buildRegistry() {
  const categories = rawCategories.map((c) => CategorySchema.parse(c)).sort((a, b) => a.order - b.order);
  const subcategories = rawSubcategories
    .map((s) => SubcategorySchema.parse(s))
    .sort((a, b) => a.order - b.order);
  const products = rawProducts.map((p) => ProductItemSchema.parse(p));
  const articles = rawArticles.map((a) => ArticleSchema.parse(a));
  const staticPages = rawStaticPages.map((p) => StaticPageMetaSchema.parse(p));
  const secretCombos = rawSecretCombos.map((c) => SecretComboSchema.parse(c));

  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();

  const registerId = (id: string, context: string) => {
    if (seenIds.has(id)) {
      throw new Error(`[Registry] Collision d'identifiant détectée : "${id}" (${context})`);
    }
    seenIds.add(id);
  };

  const registerUrl = (path: string, context: string) => {
    const normalized = normalizePath(path);
    if (seenUrls.has(normalized)) {
      throw new Error(`[Registry] Collision d'URL détectée : "${normalized}" (${context})`);
    }
    seenUrls.add(normalized);
  };

  const categoryMap = new Map<string, Category>();
  for (const cat of categories) {
    if (!isValidSlug(cat.slug)) throw new Error(`[Registry] Slug de catégorie invalide: ${cat.slug}`);
    if (RESERVED_TOP_LEVEL_SLUGS.has(cat.slug)) {
      throw new Error(`[Registry] Le slug de catégorie "${cat.slug}" entre en conflit avec une route réservée.`);
    }
    registerId(cat.id, `category:${cat.slug}`);
    registerUrl(routes.category(cat.slug), `category:${cat.slug}`);
    categoryMap.set(cat.slug, cat);
  }

  const subcategoryMap = new Map<string, Subcategory>();
  for (const sub of subcategories) {
    if (!categoryMap.has(sub.categorySlug)) {
      throw new Error(`[Registry] Sous-catégorie "${sub.slug}" référence une catégorie inexistante: "${sub.categorySlug}"`);
    }
    registerId(sub.id, `subcategory:${sub.slug}`);
    registerUrl(routes.subcategory(sub.categorySlug, sub.slug), `subcategory:${sub.slug}`);
    subcategoryMap.set(`${sub.categorySlug}/${sub.slug}`, sub);
  }

  const subcategorySlugsSet = new Set(subcategories.map((s) => s.slug));
  const productMap = new Map<string, ProductItem>();
  for (const prod of products) {
    if (!categoryMap.has(prod.categorySlug)) {
      throw new Error(`[Registry] Produit "${prod.slug}" référence une catégorie inexistante: "${prod.categorySlug}"`);
    }
    for (const subSlug of prod.subcategorySlugs) {
      if (!subcategorySlugsSet.has(subSlug)) {
        throw new Error(`[Registry] Produit "${prod.slug}" référence une sous-catégorie inexistante: "${subSlug}"`);
      }
    }
    registerId(prod.id, `product:${prod.slug}`);
    registerUrl(routes.product(prod.slug), `product:${prod.slug}`);
    productMap.set(prod.slug, prod);
  }

  const articleMap = new Map<string, Article>();
  for (const art of articles) {
    if (!categoryMap.has(art.categorySlug)) {
      throw new Error(`[Registry] Article "${art.slug}" référence une catégorie inexistante: "${art.categorySlug}"`);
    }
    for (const relSlug of art.relatedProductSlugs) {
      if (!productMap.has(relSlug)) {
        throw new Error(`[Registry] Article "${art.slug}" référence un produit inexistant: "${relSlug}"`);
      }
    }
    registerId(art.id, `article:${art.slug}`);
    registerUrl(routes.article(art.slug), `article:${art.slug}`);
    articleMap.set(art.slug, art);
  }

  const staticPageMap = new Map<string, StaticPageMeta>();
  for (const page of staticPages) {
    registerId(page.id, `page:${page.path}`);
    registerUrl(page.path, `page:${page.path}`);
    staticPageMap.set(normalizePath(page.path), page);
  }

  for (const combo of secretCombos) {
    registerId(combo.id, `secret-combo:${combo.slug}`);
    for (const pSlug of combo.productSlugs) {
      if (!productMap.has(pSlug)) {
        throw new Error(`[Registry] Combo secret "${combo.slug}" référence un produit inexistant: "${pSlug}"`);
      }
    }
  }

  // Validate redirect sources do not collide with active canonical URLs
  for (const rule of redirectRules) {
    const src = normalizePath(rule.source);
    if (seenUrls.has(src)) {
      throw new Error(`[Registry] Conflit de redirection : la source "${src}" est déjà une route canonique active.`);
    }
  }

  return {
    categories,
    subcategories,
    products,
    articles,
    staticPages,
    secretCombos,
    categoryMap,
    subcategoryMap,
    productMap,
    articleMap,
    staticPageMap,
    allCanonicalPaths: Array.from(seenUrls).sort(),
  };
}

const registry = buildRegistry();

export function getPublishedCategories(): Category[] {
  return registry.categories.filter((c) => c.status === "published");
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const cat = registry.categoryMap.get(slug);
  return cat && cat.status === "published" ? cat : undefined;
}

export function getSubcategoriesByCategory(categorySlug: string): Subcategory[] {
  return registry.subcategories.filter(
    (s) => s.status === "published" && s.categorySlug === categorySlug
  );
}

export function getAllPublishedSubcategories(): Subcategory[] {
  return registry.subcategories.filter((s) => s.status === "published");
}

export function getSubcategory(categorySlug: string, subcategorySlug: string): Subcategory | undefined {
  const sub = registry.subcategoryMap.get(`${categorySlug}/${subcategorySlug}`);
  return sub && sub.status === "published" ? sub : undefined;
}

export function getPublishedProducts(): ProductItem[] {
  return registry.products.filter((p) => p.status === "published");
}

export function getFeaturedProducts(): ProductItem[] {
  return getPublishedProducts().filter((p) => p.featured);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  const prod = registry.productMap.get(slug);
  return prod && prod.status === "published" ? prod : undefined;
}

export function getProductsBySubcategory(subcategorySlug: string): ProductItem[] {
  return getPublishedProducts().filter((p) => p.subcategorySlugs.includes(subcategorySlug));
}

export function getProductsByGroup(group: ProductItem["group"]): ProductItem[] {
  return getPublishedProducts().filter((p) => p.group === group);
}

export function getRelatedProducts(product: ProductItem, limit = 4): ProductItem[] {
  return getPublishedProducts()
    .filter((p) => p.slug !== product.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.group === product.group) score += 3;
      const sharedSubs = candidate.subcategorySlugs.filter((s) =>
        product.subcategorySlugs.includes(s)
      ).length;
      score += sharedSubs;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name, "fr"))
    .slice(0, limit)
    .map((x) => x.candidate);
}

export function getPublishedArticles(): Article[] {
  return registry.articles
    .filter((a) => a.status === "published")
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title, "fr"));
}

export function getArticleBySlug(slug: string): Article | undefined {
  const art = registry.articleMap.get(slug);
  return art && art.status === "published" ? art : undefined;
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return getPublishedArticles().filter((a) => a.categorySlug === categorySlug);
}

export function getArticlesBySubcategory(subcategorySlug: string): Article[] {
  return getPublishedArticles().filter((a) => a.subcategorySlugs.includes(subcategorySlug));
}

export function getStaticPageMeta(path: string): StaticPageMeta | undefined {
  return registry.staticPageMap.get(normalizePath(path));
}

export function getPublishedStaticPages(): StaticPageMeta[] {
  return registry.staticPages.filter((p) => p.status === "published");
}

export function getSecretCombos(): SecretCombo[] {
  return registry.secretCombos;
}

export function getAllCanonicalPaths(): string[] {
  return registry.allCanonicalPaths;
}

/** Dynamically generates breadcrumbs from real content hierarchy. */
export function buildBreadcrumbsForCategory(category: Category): BreadcrumbItem[] {
  return [
    { label: "Accueil", href: routes.home() },
    { label: category.name, href: routes.category(category.slug) },
  ];
}

export function buildBreadcrumbsForSubcategory(
  category: Category,
  subcategory: Subcategory
): BreadcrumbItem[] {
  return [
    { label: "Accueil", href: routes.home() },
    { label: category.name, href: routes.category(category.slug) },
    { label: subcategory.name, href: routes.subcategory(category.slug, subcategory.slug) },
  ];
}

export function buildBreadcrumbsForProduct(product: ProductItem): BreadcrumbItem[] {
  const category = getCategoryBySlug(product.categorySlug);
  const firstSub = getAllPublishedSubcategories().find(
    (s) => s.categorySlug === product.categorySlug && product.subcategorySlugs.includes(s.slug)
  );
  const trail: BreadcrumbItem[] = [{ label: "Accueil", href: routes.home() }];
  if (category) {
    trail.push({ label: category.name, href: routes.category(category.slug) });
  }
  if (category && firstSub) {
    trail.push({
      label: firstSub.name,
      href: routes.subcategory(category.slug, firstSub.slug),
    });
  }
  trail.push({ label: product.name, href: routes.product(product.slug) });
  return trail;
}

export function buildBreadcrumbsForArticle(article: Article): BreadcrumbItem[] {
  const category = getCategoryBySlug(article.categorySlug);
  const trail: BreadcrumbItem[] = [{ label: "Accueil", href: routes.home() }];
  if (category) {
    trail.push({ label: category.name, href: routes.category(category.slug) });
  }
  trail.push({ label: article.title, href: routes.article(article.slug) });
  return trail;
}

/**
 * Generates deterministic, lexically sorted sitemap entries strictly excluding
 * drafts, archived entries, redirects, and noindex pages.
 */
export function getSitemapEntriesBySegment(
  segment: "pages" | "categories" | "products" | "articles"
): SitemapEntry[] {
  const redirectSources = new Set(redirectRules.map((r) => normalizePath(r.source)));
  const entries: SitemapEntry[] = [];

  const pushIfEligible = (path: string, lastmod: string, noindex: boolean) => {
    const normalized = normalizePath(path);
    if (noindex || redirectSources.has(normalized)) return;
    entries.push({
      url: toAbsoluteUrl(normalized),
      path: normalized,
      lastmod,
      segment,
    });
  };

  if (segment === "pages") {
    for (const page of getPublishedStaticPages()) {
      pushIfEligible(page.path, page.updatedAt, page.seo.noindex);
    }
  } else if (segment === "categories") {
    for (const cat of getPublishedCategories()) {
      pushIfEligible(routes.category(cat.slug), cat.updatedAt, cat.seo.noindex);
    }
    for (const sub of getAllPublishedSubcategories()) {
      pushIfEligible(
        routes.subcategory(sub.categorySlug, sub.slug),
        sub.updatedAt,
        sub.seo.noindex
      );
    }
  } else if (segment === "products") {
    for (const prod of getPublishedProducts()) {
      pushIfEligible(routes.product(prod.slug), prod.updatedAt, prod.seo.noindex);
    }
  } else if (segment === "articles") {
    for (const art of getPublishedArticles()) {
      pushIfEligible(routes.article(art.slug), art.updatedAt, art.seo.noindex);
    }
  }

  return entries.sort((a, b) => a.url.localeCompare(b.url, "en"));
}

/** Builds a lightweight unified search index for instant desktop/mobile lookup. */
export function getSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [
    {
      id: "tool-calc",
      title: "Calculateur de Calories & Macros",
      subtitle: "Outil interactif pour composer votre bol et estimer le prix US",
      href: routes.calculator(),
      kind: "Outil",
      keywords: "calculateur calories macros proteines bol burrito prix",
    },
    {
      id: "tool-prices",
      title: "Grille Complète des Prix US ($)",
      subtitle: "Tableau comparatif filtrable par prix, calories et protéines",
      href: routes.prices(),
      kind: "Outil",
      keywords: "prix tarif dollar tableau comparatif cout",
    },
    {
      id: "tool-secret",
      title: "Le Guide du Menu Secret",
      subtitle: "Combinaisons hors-carte, scripts caisse et économies",
      href: routes.secretMenu(),
      kind: "Menu Secret",
      keywords: "secret quesarito nachos hack astuce script",
    },
  ];

  for (const cat of getPublishedCategories()) {
    docs.push({
      id: cat.id,
      title: cat.name,
      subtitle: cat.description,
      href: routes.category(cat.slug),
      kind: "Catégorie",
      keywords: `${cat.name} ${cat.slug} ${cat.description}`.toLowerCase(),
    });
  }

  for (const sub of getAllPublishedSubcategories()) {
    docs.push({
      id: sub.id,
      title: sub.name,
      subtitle: sub.description,
      href: routes.subcategory(sub.categorySlug, sub.slug),
      kind: "Catégorie",
      keywords: `${sub.name} ${sub.slug} ${sub.categorySlug} ${sub.description}`.toLowerCase(),
    });
  }

  for (const prod of getPublishedProducts()) {
    docs.push({
      id: prod.id,
      title: prod.name,
      subtitle: `${prod.nutrition.calories} kcal · ${prod.nutrition.proteinG} g protéines · ${prod.englishName}`,
      href: routes.product(prod.slug),
      kind: "Produit",
      keywords: `${prod.name} ${prod.englishName} ${prod.group} ${prod.dietaryTags.join(" ")}`.toLowerCase(),
    });
  }

  for (const art of getPublishedArticles()) {
    docs.push({
      id: art.id,
      title: art.title,
      subtitle: art.excerpt,
      href: routes.article(art.slug),
      kind: "Guide",
      keywords: `${art.title} ${art.excerpt} ${art.badge ?? ""}`.toLowerCase(),
    });
  }

  return docs;
}
