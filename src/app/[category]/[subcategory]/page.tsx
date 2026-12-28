import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator, ArrowRight, CheckCircle2, AlertTriangle, Scale, Sparkles } from "lucide-react";
import { routes } from "@/config/routes";
import {
  buildBreadcrumbsForSubcategory,
  getAllPublishedSubcategories,
  getArticlesBySubcategory,
  getCategoryBySlug,
  getProductsBySubcategory,
  getSubcategoriesByCategory,
  getSubcategory,
} from "@/content/registry";
import { SUBCATEGORY_GUIDES } from "@/content/subcategory-guides";
import { buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatUsd, GROUP_LABELS } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { DietaryBadge } from "@/components/ui/DietaryBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ProductImage } from "@/components/ui/ProductImage";
import { JsonLd } from "@/components/ui/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPublishedSubcategories().map((sub) => ({
    category: sub.categorySlug,
    subcategory: sub.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category: catSlug, subcategory: subSlug } = await params;
  const sub = getSubcategory(catSlug, subSlug);
  if (!sub) return {};
  return buildPageMetadata({
    title: sub.seo.title,
    description: sub.seo.description,
    path: routes.subcategory(catSlug, subSlug),
    noindex: sub.seo.noindex,
    image: sub.image,
  });
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category: catSlug, subcategory: subSlug } = await params;
  const category = getCategoryBySlug(catSlug);
  const subcategory = getSubcategory(catSlug, subSlug);
  if (!category || !subcategory) notFound();

  const products = getProductsBySubcategory(subcategory.slug);
  const articles = getArticlesBySubcategory(subcategory.slug);
  const siblingSubcategories = getSubcategoriesByCategory(category.slug).filter(
    (s) => s.slug !== subcategory.slug
  );
  const guide = SUBCATEGORY_GUIDES[subcategory.slug];

  return (
    <div className="site-container py-8 sm:py-12 space-y-12">
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: subcategory.name,
          description: subcategory.description,
          path: routes.subcategory(category.slug, subcategory.slug),
          items: products.map((p) => ({ name: p.name, path: routes.product(p.slug) })),
        })}
      />
      <div>
        <Breadcrumbs items={buildBreadcrumbsForSubcategory(category, subcategory)} />
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-3 max-w-3xl">
            <FreshnessBadge dateIso={subcategory.updatedAt} />
            <h1 className="fluid-page-title font-extrabold text-ink">
              {subcategory.name}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {subcategory.intro}
            </p>
          </div>
          <Link
            href={routes.calculator()}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover transition-colors"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Composer dans le calculateur
          </Link>
        </div>
      </div>

      {/* Actionable Subcategory Briefing: Key Facts, Comparison, Sample Order & Caution */}
      {guide && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 editorial-card p-6 space-y-5">
            <h2 className="text-xl font-extrabold text-ink">
              L&apos;essentiel à savoir avant de commander
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-ink/90">
              {guide.keyFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-secondary mt-1"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{fact}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-[10px] border border-border bg-surface-warm/60 p-4 space-y-1.5">
              <h3 className="inline-flex items-center gap-2 text-sm font-extrabold text-ink">
                <Scale className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                {guide.comparison.heading}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {guide.comparison.summary}
              </p>
            </div>

            <div className="rounded-[10px] border border-accent/50 bg-accent-soft/50 p-4 flex items-start gap-2.5 text-sm text-ink/90">
              <AlertTriangle
                className="h-4 w-4 shrink-0 text-[#7D5710] mt-0.5"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong className="text-ink">Point de vigilance :</strong> {guide.watchOut}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 editorial-card p-6 flex flex-col justify-between gap-5 bg-surface">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F2EA] px-3 py-1 text-xs font-bold text-secondary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Exemple de commande prête à l&apos;emploi
              </span>
              <h2 className="text-xl font-extrabold text-ink">{guide.sampleOrder.title}</h2>
              <p className="text-sm text-ink/85 leading-relaxed">
                {guide.sampleOrder.ingredients}
              </p>
              <div className="grid grid-cols-3 gap-2 rounded-lg bg-surface-warm/70 p-3 text-center text-xs">
                <div>
                  <span className="block text-ink-muted">Énergie</span>
                  <strong className="text-ink">{guide.sampleOrder.calories}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Protéines</span>
                  <strong className="text-secondary">{guide.sampleOrder.protein}</strong>
                </div>
                <div>
                  <span className="block text-ink-muted">Budget US</span>
                  <strong className="text-primary">{guide.sampleOrder.priceUsd}</strong>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-border/70">
              {guide.relatedGuideSlug && guide.relatedGuideLabel && (
                <Link
                  href={routes.article(guide.relatedGuideSlug)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
                >
                  <span>{guide.relatedGuideLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              )}
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
                <Link
                  href={routes.prices()}
                  className="text-ink-muted hover:text-primary underline underline-offset-4"
                >
                  Consulter la grille des prix US ($)
                </Link>
                <Link
                  href={routes.secretMenu()}
                  className="text-ink-muted hover:text-primary underline underline-offset-4"
                >
                  Explorer le menu secret
                </Link>
              </div>
            </div>
          </aside>
        </section>
      )}

      {/* Matching Products */}
      <section className="space-y-5">
        <h2 className="fluid-section-title font-extrabold text-ink">
          Ingrédients &amp; options recommandées ({products.length})
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span
                  className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-xs font-extrabold shadow-sm ${
                    product.includedInEntree
                      ? "bg-[#E7F2EA] text-secondary"
                      : "bg-surface/95 text-primary border border-border"
                  }`}
                >
                  {product.includedInEntree ? "Inclus" : formatUsd(product.priceUsd)}
                </span>
              </div>
              <div className="p-5 flex flex-1 flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    {GROUP_LABELS[product.group]}
                  </p>
                  <h3 className="text-base font-extrabold text-ink">{product.name}</h3>
                  <p className="text-sm text-ink-muted line-clamp-2">{product.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2 rounded-lg bg-surface-warm/70 p-2.5 text-center text-xs">
                    <div>
                      <span className="block text-ink-muted">Calories</span>
                      <strong className="text-ink">{product.nutrition.calories}</strong>
                    </div>
                    <div>
                      <span className="block text-ink-muted">Prot.</span>
                      <strong className="text-secondary">{product.nutrition.proteinG} g</strong>
                    </div>
                    <div>
                      <span className="block text-ink-muted">Gluc.</span>
                      <strong className="text-ink">{product.nutrition.carbsG} g</strong>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.dietaryTags.slice(0, 3).map((tag) => (
                      <DietaryBadge key={tag} tag={tag} compact />
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {articles.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-ink">Guides liés</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {articles.map((art) => (
              <Link
                key={art.id}
                href={routes.article(art.slug)}
                className="editorial-card editorial-card-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-ink">{art.title}</h3>
                  <p className="text-xs text-ink-muted mt-1 line-clamp-2">{art.excerpt}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sibling Subcategories Contextual Navigation */}
      {siblingSubcategories.length > 0 && (
        <section className="space-y-4 border-t border-border pt-8">
          <h2 className="text-xl font-extrabold text-ink">
            Autres guides dans {category.name}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {siblingSubcategories.map((sib) => (
              <Link
                key={sib.id}
                href={routes.subcategory(category.slug, sib.slug)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
              >
                <span>{sib.name}</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {subcategory.faq.length > 0 && (
        <div className="max-w-4xl">
          <FaqAccordion items={subcategory.faq} />
        </div>
      )}
    </div>
  );
}
