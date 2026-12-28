import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, User, ArrowRight, Calculator, DollarSign } from "lucide-react";
import { withBasePath } from "@/config/site";
import { routes } from "@/config/routes";
import {
  buildBreadcrumbsForArticle,
  getArticleBySlug,
  getCategoryBySlug,
  getProductBySlug,
  getPublishedArticles,
} from "@/content/registry";
import { buildArticleJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatFrenchDate, formatUsd } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArticleBody } from "@/components/editorial/ArticleBody";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LeadMagnetForm } from "@/components/ui/LeadMagnetForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProductImage } from "@/components/ui/ProductImage";
import { AdSlot } from "@/components/ads/AdSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedArticles().map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.seo.title,
    description: article.seo.description,
    path: routes.article(article.slug),
    noindex: article.seo.noindex,
    image: article.image,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const parentCategory = getCategoryBySlug(article.categorySlug);
  const relatedProducts = article.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const allArticles = getPublishedArticles();
  const currentIdx = allArticles.findIndex((a) => a.slug === article.slug);
  const rotated = [
    ...allArticles.slice(currentIdx + 1),
    ...allArticles.slice(0, currentIdx),
  ];
  const otherArticles = rotated.slice(0, 3);

  return (
    <div className="site-container py-8 sm:py-12">
      <JsonLd data={buildArticleJsonLd(article, routes.article(article.slug))} />

      <div className="grid grid-cols-1 gap-10 xl:grid-cols-12 xl:items-start">
        <article className="xl:col-span-8 min-w-0 space-y-10">
          <header className="space-y-5">
            <Breadcrumbs items={buildBreadcrumbsForArticle(article)} />

            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
              {article.badge && (
                <span className="rounded-full bg-accent-soft px-3 py-1 font-bold text-[#7D5710]">
                  {article.badge}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTimeMinutes} min de lecture
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                {article.author}
              </span>
              <span>
                Mis à jour le{" "}
                <time dateTime={article.updatedAt}>{formatFrenchDate(article.updatedAt)}</time>
              </span>
            </div>

            <h1 className="fluid-page-title font-extrabold text-ink leading-tight">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">{article.excerpt}</p>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] border border-border shadow-md">
              <Image
                src={withBasePath(article.image)}
                alt={article.imageAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1280px) 100vw, 840px"
                className="object-cover"
              />
            </div>
          </header>

          <ArticleBody
            sections={article.sections}
            midArticleSlot={<AdSlot placement="article-mid-content" />}
          />

          {/* Related products */}
          {relatedProducts.length > 0 && (
            <section className="space-y-4 border-t border-border pt-8">
              <h2 className="text-xl font-extrabold text-ink">Éléments du menu mentionnés</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relatedProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={routes.product(product.slug)}
                    className="editorial-card editorial-card-interactive p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative h-13 w-13 shrink-0 overflow-hidden rounded-[8px] border border-border bg-surface-warm">
                        <ProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          sizes="52px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-ink truncate">{product.name}</h3>
                        <p className="text-xs text-ink-muted">
                          {product.nutrition.calories} kcal · {product.nutrition.proteinG} g prot ·{" "}
                          {product.includedInEntree ? "Inclus" : formatUsd(product.priceUsd)}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {article.faq.length > 0 && <FaqAccordion items={article.faq} />}

          <LeadMagnetForm />

          {otherArticles.length > 0 && (
            <section className="space-y-4 pt-2">
              <h2 className="text-xl font-extrabold text-ink">À lire également</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {otherArticles.map((other) => (
                  <Link
                    key={other.id}
                    href={routes.article(other.slug)}
                    className="editorial-card editorial-card-interactive p-5 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <h3 className="text-base font-extrabold text-ink leading-snug">
                        {other.title}
                      </h3>
                      <p className="text-xs text-ink-muted line-clamp-2">{other.excerpt}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-primary">
                      Lire ce guide
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Desktop editorial sidebar: quick tools + prepared sticky AdSense sidebar placement */}
        <aside
          aria-label="Outils pratiques et complément"
          className="hidden xl:block xl:col-span-4 xl:sticky xl:top-24 space-y-6"
        >
          <div className="editorial-card p-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Passer à l&apos;action
            </p>
            <h2 className="text-lg font-extrabold text-ink">
              Composez votre commande avant la caisse
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Vérifiez les calories, protéines et le budget moyen en dollars ($) de votre bol en
              quelques clics.
            </p>
            <div className="space-y-2.5">
              <Link
                href={routes.calculator()}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover transition-colors"
              >
                <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                Ouvrir le Calculateur
              </Link>
              <Link
                href={routes.prices()}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-4 text-sm font-bold text-ink hover:bg-surface-warm transition-colors"
              >
                <DollarSign className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                Voir la Grille des Prix ($)
              </Link>
              {parentCategory && (
                <Link
                  href={routes.category(parentCategory.slug)}
                  className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[10px] bg-surface-warm/70 px-4 text-xs font-bold text-ink hover:text-primary transition-colors"
                >
                  <span>Explorer toute la rubrique {parentCategory.shortLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          <AdSlot placement="article-sidebar" />
        </aside>
      </div>
    </div>
  );
}
