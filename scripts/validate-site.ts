import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { redirectRules } from "../src/config/redirects";
import { normalizePath, RESERVED_TOP_LEVEL_SLUGS, routes, toAbsoluteUrl } from "../src/config/routes";
import {
  getAllCanonicalPaths,
  getAllPublishedSubcategories,
  getPublishedArticles,
  getPublishedCategories,
  getPublishedProducts,
  getPublishedStaticPages,
  getSecretCombos,
  getSitemapEntriesBySegment,
} from "../src/content/registry";
import { buildSegmentSitemapXml, buildSitemapIndexXml, SITEMAP_SEGMENTS } from "../src/lib/sitemap";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildCollectionPageJsonLd,
  buildFaqJsonLd,
  buildMenuItemJsonLd,
  buildProductFaq,
  buildWebApplicationJsonLd,
  buildWebPageJsonLd,
} from "../src/lib/seo";
import { buildBreadcrumbsForArticle, buildBreadcrumbsForProduct } from "../src/content/registry";
import { SUBCATEGORY_GUIDES } from "../src/content/subcategory-guides";
import robots from "../src/app/robots";

let passed = 0;

function check(label: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`  ✓ ${label}`);
  } catch (err) {
    console.error(`  ✗ ${label}`);
    throw err;
  }
}

console.log("\n=== Validation technique automatisée — Chipotle Guide ===\n");

// 1. Architecture & Registry integrity
console.log("[1/5] Architecture & Modèle de contenu");
check("Catégories, sous-catégories, produits et articles publiés présents", () => {
  assert(getPublishedCategories().length >= 5, "Attendu >= 5 catégories");
  assert(getAllPublishedSubcategories().length >= 13, "Attendu >= 13 sous-catégories");
  assert(getPublishedProducts().length >= 20, "Attendu >= 20 produits");
  assert(getPublishedArticles().length >= 5, "Attendu >= 5 articles");
  assert(getPublishedStaticPages().length >= 8, "Attendu >= 8 pages statiques");
});

check("Toutes les images référencées existent dans /public/images et utilisent un format moderne (WebP/AVIF)", () => {
  const publicDir = path.join(process.cwd(), "public");
  const allImages = new Set<string>([
    ...getPublishedCategories().map((c) => c.image),
    ...getAllPublishedSubcategories().map((s) => s.image),
    ...getPublishedProducts().map((p) => p.image),
    ...getPublishedArticles().map((a) => a.image),
    ...getSecretCombos().map((s) => s.image),
  ]);
  for (const img of allImages) {
    const filePath = path.join(publicDir, img.replace(/^\//, ""));
    assert(fs.existsSync(filePath), `Image manquante: ${filePath}`);
    assert(/\.(webp|avif)$/i.test(img), `Format moderne WebP/AVIF requis pour ${img}`);
  }
});

check("Chaque produit possède sa propre image WebP/AVIF unique (zéro doublon) et un fallback existe", () => {
  const publicDir = path.join(process.cwd(), "public");
  const seenProductImages = new Map<string, string>();
  for (const prod of getPublishedProducts()) {
    assert(
      prod.image.startsWith("/images/products/"),
      `Image produit hors répertoire dédié /images/products/: ${prod.slug} -> ${prod.image}`
    );
    assert(
      /\.(webp|avif)$/i.test(prod.image),
      `Format moderne WebP/AVIF requis pour ${prod.slug}: ${prod.image}`
    );
    assert(
      !seenProductImages.has(prod.image),
      `Image dupliquée entre "${seenProductImages.get(prod.image)}" et "${prod.slug}": ${prod.image}`
    );
    seenProductImages.set(prod.image, prod.slug);
    assert(prod.imageAlt.trim().length >= 15, `Alt text descriptif requis pour ${prod.slug}`);
  }
  const fallbackPath = path.join(publicDir, "images/products/fallback-product.webp");
  assert(fs.existsSync(fallbackPath), `Image fallback manquante: ${fallbackPath}`);
});

// 2. URLs, slugs, collisions & redirects
console.log("\n[2/5] URL, Canonicalisation & Redirections");
const allPaths = getAllCanonicalPaths();
const allPathsSet = new Set(allPaths);

check("Toutes les URL canoniques sont en minuscules sans trailing slash superflu", () => {
  for (const p of allPaths) {
    assert.equal(p, normalizePath(p), `URL non normalisée: ${p}`);
    if (p !== "/") {
      assert(!p.endsWith("/"), `Trailing slash interdit: ${p}`);
    }
    assert(!p.includes(" "), `Espace interdit dans URL: ${p}`);
    assert(!p.includes("?"), `Query string interdite dans URL canonique: ${p}`);
  }
});

check("Aucune chaîne ni boucle de redirection et toutes les destinations sont valides", () => {
  const sourceSet = new Set(redirectRules.map((r) => normalizePath(r.source)));
  for (const rule of redirectRules) {
    const src = normalizePath(rule.source);
    const dest = normalizePath(rule.destination);
    assert.notEqual(src, dest, `Boucle de redirection: ${src}`);
    assert(!sourceSet.has(dest), `Chaîne de redirection détectée: ${src} -> ${dest}`);
    assert(!allPathsSet.has(src), `Source de redirection collisionne une route active: ${src}`);
    assert(allPathsSet.has(dest), `Destination de redirection inexistante: ${dest}`);
    assert.equal(rule.permanent, true, `Redirection devrait être 301 permanente: ${src}`);
  }
});

// 3. SEO titles & meta descriptions uniqueness
console.log("\n[3/5] Métadonnées SEO (titres, descriptions & FAQ)");
check("Titres SEO uniques, calibrés (<= 68 car., sans doublon de marque) et méta-descriptions uniques", () => {
  const seenTitles = new Set<string>();
  const seenDescs = new Set<string>();

  const registerMeta = (title: string, desc: string, context: string) => {
    assert(title.trim().length >= 10, `Titre trop court pour ${context}`);
    assert(title.trim().length <= 68, `Titre SEO trop long (${title.length} car.) pour ${context}: "${title}"`);
    assert(desc.trim().length >= 100 && desc.trim().length <= 168, `Meta description hors plage 100–168 car. (${desc.length}) pour ${context}`);
    assert(!seenTitles.has(title), `Titre SEO dupliqué: "${title}" (${context})`);
    assert(!seenDescs.has(desc), `Meta description dupliquée: "${desc}" (${context})`);
    seenTitles.add(title);
    seenDescs.add(desc);
  };

  for (const p of getPublishedStaticPages()) registerMeta(p.seo.title, p.seo.description, p.path);
  for (const c of getPublishedCategories()) registerMeta(c.seo.title, c.seo.description, c.slug);
  for (const s of getAllPublishedSubcategories())
    registerMeta(s.seo.title, s.seo.description, `${s.categorySlug}/${s.slug}`);
  for (const p of getPublishedProducts()) registerMeta(p.seo.title, p.seo.description, p.slug);
  for (const a of getPublishedArticles()) registerMeta(a.seo.title, a.seo.description, a.slug);
});

check("Couverture FAQ complète sur toutes les catégories, sous-catégories, articles et produits", () => {
  for (const c of getPublishedCategories()) {
    assert(c.faq.length >= 1, `FAQ manquante sur catégorie ${c.slug}`);
  }
  for (const s of getAllPublishedSubcategories()) {
    assert(s.faq.length >= 1, `FAQ manquante sur sous-catégorie ${s.categorySlug}/${s.slug}`);
  }
  for (const a of getPublishedArticles()) {
    assert(a.faq.length >= 1, `FAQ manquante sur article ${a.slug}`);
  }
  for (const p of getPublishedProducts()) {
    const pFaq = buildProductFaq(p);
    assert(pFaq.length >= 3, `FAQ produit incomplète pour ${p.slug}`);
  }
});

// 4. XML Sitemaps & robots.txt
console.log("\n[4/5] Sitemaps XML & robots.txt");
check("Sitemap index XML valide et référence chaque segment non vide", () => {
  const indexXml = buildSitemapIndexXml();
  assert(indexXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert(indexXml.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'));
  assert(indexXml.includes("<sitemapindex"));
  for (const seg of SITEMAP_SEGMENTS) {
    assert(indexXml.includes(`/sitemaps/${seg}.xml`), `Segment manquant dans index: ${seg}`);
  }
});

check("Sitemaps segmentés déterministes, sans doublons, HTTPS absolus, sans changefreq/priority", () => {
  const globalUrls = new Set<string>();
  const redirectSources = new Set(redirectRules.map((r) => normalizePath(r.source)));

  for (const seg of SITEMAP_SEGMENTS) {
    const entries = getSitemapEntriesBySegment(seg);
    const xml1 = buildSegmentSitemapXml(seg);
    const xml2 = buildSegmentSitemapXml(seg);
    assert.equal(xml1, xml2, `Sitemap non déterministe: ${seg}`);
    assert(!xml1.includes("<changefreq>"), `changefreq inutile dans ${seg}`);
    assert(!xml1.includes("<priority>"), `priority inutile dans ${seg}`);
    assert(xml1.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'));

    const sortedUrls = entries.map((e) => e.url);
    assert.deepEqual(
      sortedUrls,
      [...sortedUrls].sort((a, b) => a.localeCompare(b, "en")),
      `Ordre non lexical dans ${seg}`
    );

    for (const entry of entries) {
      assert(entry.url.startsWith("https://"), `URL non HTTPS dans sitemap: ${entry.url}`);
      assert(!globalUrls.has(entry.url), `Doublon d'URL dans sitemap: ${entry.url}`);
      assert(!redirectSources.has(entry.path), `URL redirigée incluse dans sitemap: ${entry.path}`);
      globalUrls.add(entry.url);
    }
  }

  // Exact match between canonical indexable routes and sitemap entries
  assert.equal(globalUrls.size, allPaths.length, "Désalignement sitemap vs routes canoniques");
});

check("robots.txt autorise / (y compris Mediapartners-Google) et référence le sitemap index", () => {
  const cfg = robots();
  assert.equal(cfg.sitemap, toAbsoluteUrl(routes.sitemapIndex()));
  const rules = Array.isArray(cfg.rules) ? cfg.rules : [cfg.rules];
  assert.equal(rules[0]?.allow, "/");
  assert(
    rules.some((r) => r?.userAgent === "Mediapartners-Google" && r.allow === "/"),
    "Mediapartners-Google doit être autorisé dans robots.txt pour AdSense"
  );
});

check("Préparation Google AdSense : emplacements absents des pages légales/contact et route ads.txt réservée", () => {
  const excludedDirs = [
    "src/app/a-propos/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/mentions-legales/page.tsx",
    "src/app/conditions-generales-utilisation/page.tsx",
    "src/app/politique-de-confidentialite/page.tsx",
    "src/app/politique-de-cookies/page.tsx",
  ];
  for (const rel of excludedDirs) {
    const content = fs.readFileSync(path.join(process.cwd(), rel), "utf-8");
    assert(!content.includes("AdSlot"), `Aucun emplacement publicitaire autorisé sur ${rel}`);
  }
  assert(
    fs.existsSync(path.join(process.cwd(), "src/app/ads.txt/route.ts")),
    "La route /ads.txt doit exister pour la compatibilité AdSense"
  );
});

// 5. Structured Data (Schema.org JSON-LD)
console.log("\n[5/5] Données structurées JSON-LD & Maillage");
check("Schémas JSON-LD valides pour Produits, Articles, Collections, WebApplication, Pages, Fil d'Ariane et FAQ", () => {
  const prod = getPublishedProducts()[0];
  const prodLd = buildMenuItemJsonLd(prod, routes.product(prod.slug));
  assert.equal(prodLd["@type"], "MenuItem");
  assert(!("aggregateRating" in prodLd), "Aucun avis inventé autorisé");
  assert(!("review" in prodLd), "Aucun avis inventé autorisé");

  const art = getPublishedArticles()[0];
  const artLd = buildArticleJsonLd(art, routes.article(art.slug));
  assert.equal(artLd["@type"], "Article");

  const colLd = buildCollectionPageJsonLd({
    name: "Test",
    description: "Description",
    path: "/menu-et-prix",
    items: [{ name: prod.name, path: routes.product(prod.slug) }],
  });
  assert.equal(colLd["@type"], "CollectionPage");
  assert.equal(colLd.mainEntity["@type"], "ItemList");

  const appLd = buildWebApplicationJsonLd({
    name: "Calculateur",
    description: "Description",
    path: routes.calculator(),
  });
  assert.equal(appLd["@type"], "WebApplication");

  const wpLd = buildWebPageJsonLd({
    type: "AboutPage",
    name: "À propos",
    description: "Description",
    path: routes.about(),
  });
  assert.equal(wpLd["@type"], "AboutPage");

  const bcLd = buildBreadcrumbJsonLd(buildBreadcrumbsForProduct(prod));
  assert.equal(bcLd["@type"], "BreadcrumbList");
  assert(bcLd.itemListElement.length >= 3);

  const artBc = buildBreadcrumbJsonLd(buildBreadcrumbsForArticle(art));
  assert.equal(artBc["@type"], "BreadcrumbList");

  const faqLd = buildFaqJsonLd(art.faq);
  assert(faqLd && faqLd["@type"] === "FAQPage");
});

check("Aucune page isolée et intégrité complète du maillage interne (catégories, sous-catégories, produits, guides)", () => {
  const catSlugs = new Set(getPublishedCategories().map((c) => c.slug));
  const subSlugs = new Set(getAllPublishedSubcategories().map((s) => s.slug));
  const prodSlugs = new Set(getPublishedProducts().map((p) => p.slug));
  const artSlugs = new Set(getPublishedArticles().map((a) => a.slug));

  for (const catSlug of catSlugs) {
    assert(
      !RESERVED_TOP_LEVEL_SLUGS.has(catSlug),
      `Collision entre la catégorie "${catSlug}" et RESERVED_TOP_LEVEL_SLUGS`
    );
  }
  for (const prod of getPublishedProducts()) {
    assert(catSlugs.has(prod.categorySlug), `Catégorie introuvable pour ${prod.slug}`);
    assert(prod.subcategorySlugs.some((s) => subSlugs.has(s)), `Sous-catégorie manquante pour ${prod.slug}`);
  }
  for (const art of getPublishedArticles()) {
    assert(catSlugs.has(art.categorySlug), `Catégorie introuvable pour guide ${art.slug}`);
    assert(art.sections.length >= 2, `Article trop léger (< 2 sections) : ${art.slug}`);
    for (const relProd of art.relatedProductSlugs) {
      assert(prodSlugs.has(relProd), `Lien interne cassé dans ${art.slug} -> produit ${relProd}`);
    }
  }
  for (const sub of getAllPublishedSubcategories()) {
    const guide = SUBCATEGORY_GUIDES[sub.slug];
    assert(guide, `Guide pratique manquant dans SUBCATEGORY_GUIDES pour ${sub.slug}`);
    if (guide.relatedGuideSlug) {
      assert(
        artSlugs.has(guide.relatedGuideSlug),
        `Lien interne cassé dans SUBCATEGORY_GUIDES[${sub.slug}] -> guide ${guide.relatedGuideSlug}`
      );
    }
  }
});

check("Cohérence globale des pages App Router (toute nouvelle page respecte SEO, H1, Breadcrumbs, JsonLd, WebP et pages.ts)", () => {
  const appDir = path.join(process.cwd(), "src/app");
  const staticPaths = new Set(getPublishedStaticPages().map((p) => normalizePath(p.path)));
  const pageFiles: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === "page.tsx") pageFiles.push(full);
    }
  }
  walk(appDir);

  assert(pageFiles.length >= 14, `Nombre de templates page.tsx inattendu (${pageFiles.length})`);
  for (const file of pageFiles) {
    const rel = path.relative(appDir, file).replace(/\\/g, "/");
    const routeDir = rel === "page.tsx" ? "" : rel.replace(/\/page\.tsx$/, "");
    const content = fs.readFileSync(file, "utf-8");

    assert(content.includes("buildPageMetadata"), `buildPageMetadata requis dans src/app/${rel}`);
    assert(content.includes("<h1"), `Un titre <h1> explicite est requis dans src/app/${rel}`);
    assert(content.includes("<JsonLd"), `Des données structurées <JsonLd> sont requises dans src/app/${rel}`);
    assert(
      !/["']\/images\/[^"']+\.(jpe?g|png)["']/i.test(content),
      `Image non WebP/AVIF détectée dans src/app/${rel}`
    );

    if (routeDir !== "") {
      assert(content.includes("<Breadcrumbs"), `Fil d'Ariane <Breadcrumbs> requis dans src/app/${rel}`);
    }

    // Any static App Router page must be registered in pages.ts & RESERVED_TOP_LEVEL_SLUGS
    if (!routeDir.includes("[")) {
      const staticRoute = routeDir === "" ? "/" : normalizePath(`/${routeDir}`);
      assert(
        staticPaths.has(staticRoute),
        `Nouvelle page statique non enregistrée dans src/content/pages.ts : ${staticRoute}`
      );
      if (routeDir !== "") {
        const topSegment = routeDir.split("/")[0];
        assert(
          RESERVED_TOP_LEVEL_SLUGS.has(topSegment),
          `Segment "${topSegment}" doit être ajouté dans RESERVED_TOP_LEVEL_SLUGS (src/config/routes.ts)`
        );
      }
    } else {
      assert(
        content.includes("export const dynamicParams = false"),
        `dynamicParams = false requis pour garantir de vrais HTTP 404 dans src/app/${rel}`
      );
    }
  }
});

console.log(`\n✅ Tous les contrôles ont réussi (${passed} assertions validées).\n`);
