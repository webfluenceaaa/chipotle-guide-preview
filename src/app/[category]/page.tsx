import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { siteConfig, withBasePath } from "@/config/site";
import { routes } from "@/config/routes";
import {
  buildBreadcrumbsForCategory,
  getArticlesByCategory,
  getCategoryBySlug,
  getProductBySlug,
  getPublishedCategories,
  getPublishedProducts,
  getSubcategoriesByCategory,
} from "@/content/registry";
import { buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatUsd } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { DietaryBadge } from "@/components/ui/DietaryBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LeadMagnetForm } from "@/components/ui/LeadMagnetForm";
import { ProductImage } from "@/components/ui/ProductImage";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/ui/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCategories().map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return buildPageMetadata({
    title: cat.seo.title,
    description: cat.seo.description,
    path: routes.category(cat.slug),
    noindex: cat.seo.noindex,
    image: cat.image,
  });
}

const COPYCAT_REF_SLUGS = [
  "poulet-grille-chicken",
  "riz-blanc-citron-coriandre",
  "haricots-noirs",
  "guacamole",
  "fresh-tomato-salsa",
  "fajita-veggies",
];

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const subcategories = getSubcategoriesByCategory(category.slug);
  const articles = getArticlesByCategory(category.slug);
  const subSlugSet = new Set(subcategories.map((s) => s.slug));
  const products =
    category.slug === "recettes-maison"
      ? COPYCAT_REF_SLUGS.map((s) => getProductBySlug(s)).filter(
          (p): p is NonNullable<typeof p> => Boolean(p)
        )
      : getPublishedProducts().filter(
          (p) =>
            p.categorySlug === category.slug ||
            p.subcategorySlugs.some((s) => subSlugSet.has(s))
        );

  const collectionItems = [
    ...subcategories.map((s) => ({
      name: s.name,
      path: routes.subcategory(category.slug, s.slug),
    })),
    ...articles.map((a) => ({ name: a.title, path: routes.article(a.slug) })),
    ...products.slice(0, 12).map((p) => ({ name: p.name, path: routes.product(p.slug) })),
  ];

  return (
    <div className="site-container py-8 sm:py-12 space-y-12">
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: category.name,
          description: category.description,
          path: routes.category(category.slug),
          items: collectionItems,
        })}
      />
      <div>
        <Breadcrumbs items={buildBreadcrumbsForCategory(category)} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <FreshnessBadge dateIso={category.updatedAt} />
            <h1 className="fluid-page-title font-extrabold text-ink">{category.name}</h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">{category.intro}</p>
            {category.slug === "menu-et-prix" && (
              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  href={routes.prices()}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover transition-colors"
                >
                  Ouvrir le tableau comparatif ($)
                </Link>
                <Link
                  href={routes.calculator()}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-border bg-surface px-5 text-sm font-bold text-ink hover:bg-surface-warm transition-colors"
                >
                  Calculateur de Calories
                </Link>
              </div>
            )}
            {category.slug === "menu-secret-et-astuces" && (
              <div className="pt-1">
                <Link
                  href={routes.secretMenu()}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover transition-colors"
                >
                  Explorer les combinaisons du menu secret
                </Link>
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            <div className="relative h-60 sm:h-72 w-full overflow-hidden rounded-[14px] border border-border shadow-md">
              <Image
                src={withBasePath(category.image)}
                alt={category.imageAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subcategories */}
      {subcategories.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-extrabold text-ink">Sous-catégories</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subcategories.map((sub) => (
              <Link
                key={sub.id}
                href={routes.subcategory(category.slug, sub.slug)}
                className="editorial-card editorial-card-interactive p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <h3 className="text-lg font-extrabold text-ink">{sub.name}</h3>
                  <p className="text-sm text-ink-muted">{sub.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Voir la sélection
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <AdSlot placement="category-in-content" />

      {/* Related Guides */}
      {articles.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-extrabold text-ink">Guides &amp; articles associés</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={routes.article(article.slug)}
                className="editorial-card editorial-card-interactive p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    {article.badge && (
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-bold text-[#7D5710]">
                        {article.badge}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingTimeMinutes} min
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-ink">{article.title}</h3>
                  <p className="text-sm text-ink-muted line-clamp-2">{article.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Lire l&apos;article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Products */}
      {products.length > 0 && category.slug !== "menu-secret-et-astuces" && (
        <section className="space-y-5">
          <h2 className="text-2xl font-extrabold text-ink">
            {category.slug === "recettes-maison"
              ? `Ingrédients Chipotle de référence à reproduire (${products.length})`
              : `Éléments du menu (${products.length})`}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.id}
                href={routes.product(product.slug)}
                className="editorial-card editorial-card-interactive overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-square w-full bg-surface-warm">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <span
                    className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-xs font-extrabold shadow-sm ${
                      product.includedInEntree
                        ? "bg-[#E7F2EA] text-secondary"
                        : "bg-surface/95 text-primary border border-border"
                    }`}
                  >
                    {product.includedInEntree ? "Inclus" : formatUsd(product.priceUsd)}
                  </span>
                </div>
                <div className="p-4 flex flex-1 flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-ink">{product.name}</h3>
                    <p className="text-xs text-ink-muted">
                      {product.nutrition.calories} kcal · {product.nutrition.proteinG} g protéines ·{" "}
                      {product.nutrition.carbsG} g glucides
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {product.dietaryTags.slice(0, 3).map((tag) => (
                      <DietaryBadge key={tag} tag={tag} compact />
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <LeadMagnetForm />

      {category.faq.length > 0 && (
        <div className="max-w-4xl">
          <FaqAccordion items={category.faq} />
        </div>
      )}

      {/* Logical cross-linking across complementary thematic pillars */}
      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-extrabold text-ink">
          Explorer les autres thématiques de Chipotle Guide
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {getPublishedCategories()
            .filter((other) => other.slug !== category.slug)
            .map((other) => (
              <Link
                key={other.id}
                href={routes.category(other.slug)}
                className="editorial-card editorial-card-interactive p-4 flex flex-col justify-between gap-2"
              >
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-ink">{other.name}</h3>
                  <p className="text-xs text-ink-muted line-clamp-2">{other.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                  Explorer {other.shortLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
        </div>
      </section>

      <p className="text-xs text-ink-muted border-t border-border pt-6">
        {siteConfig.priceDisclaimer}
      </p>
    </div>
  );
}
