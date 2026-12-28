import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator, ChefHat, Flame, AlertTriangle, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import {
  buildBreadcrumbsForProduct,
  getProductBySlug,
  getPublishedProducts,
  getRelatedProducts,
} from "@/content/registry";
import { buildMenuItemJsonLd, buildPageMetadata, buildProductFaq } from "@/lib/seo";
import { ALLERGEN_LABELS, formatUsd, GROUP_LABELS, GROUP_LABELS_PLURAL } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { DietaryBadge } from "@/components/ui/DietaryBadge";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProductImage } from "@/components/ui/ProductImage";
import { AdSlot } from "@/components/ads/AdSlot";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildPageMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: routes.product(product.slug),
    noindex: product.seo.noindex,
    image: product.image,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const groupPeers = getPublishedProducts()
    .filter((p) => p.group === product.group)
    .sort((a, b) => a.nutrition.calories - b.nutrition.calories);
  const netCarbs = Math.max(0, product.nutrition.carbsG - product.nutrition.fiberG);
  const productFaq = buildProductFaq(product);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <JsonLd data={buildMenuItemJsonLd(product, routes.product(product.slug))} />

      <div>
        <Breadcrumbs items={buildBreadcrumbsForProduct(product)} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left visual (1:1 studio product photo) */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-[14px] border border-border bg-surface-warm shadow-md">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right info */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-surface-warm border border-border px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink-muted">
                {GROUP_LABELS[product.group]}
              </span>
              <FreshnessBadge dateIso={product.updatedAt} />
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-ink">{product.name}</h1>
              <p className="text-sm font-medium text-ink-muted mt-1">
                Nom US sur le menu : <strong className="text-ink">{product.englishName}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-4">
              <p className="font-heading text-3xl font-extrabold text-primary">
                {product.includedInEntree ? "Inclus sans supplément" : formatUsd(product.priceUsd)}
              </p>
              {product.extraPriceUsd && (
                <p className="text-sm text-ink-muted">
                  Double portion : <strong className="text-ink">+{formatUsd(product.extraPriceUsd)}</strong>
                </p>
              )}
            </div>

            <p className="text-base text-ink/90 leading-relaxed">{product.description}</p>

            {/* Dietary tags & spice level */}
            <div className="flex flex-wrap items-center gap-2">
              {product.dietaryTags.map((tag) => (
                <DietaryBadge key={tag} tag={tag} />
              ))}
              {product.spiceLevel > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEAE9] px-2.5 py-1 text-xs font-bold text-primary">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Piment {product.spiceLevel}/3
                </span>
              )}
            </div>

            {product.allergens.length > 0 && (
              <div className="rounded-[10px] border border-primary/25 bg-[#FCEAE9]/40 p-3.5 text-sm text-ink flex items-center gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong>Allergène(s) :</strong>{" "}
                  {product.allergens.map((a) => ALLERGEN_LABELS[a] ?? a).join(", ")}.
                </span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href={routes.calculator()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-primary px-6 text-sm font-bold text-white hover:bg-primary-hover transition-colors"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                Ajouter au calculateur
              </Link>
              <Link
                href={routes.prices()}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-border bg-surface px-6 text-sm font-bold text-ink hover:bg-surface-warm transition-colors"
              >
                Comparer avec les autres éléments
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Nutrition Table */}
      <section className="editorial-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-ink">Valeurs nutritionnelles</h2>
          <p className="text-xs font-semibold text-ink-muted">
            Portion de référence : {product.nutrition.servingSize}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-[10px] bg-surface-warm/80 p-4 text-center">
            <p className="text-xs font-medium text-ink-muted">Calories</p>
            <p className="font-heading text-2xl font-extrabold text-ink mt-1">
              {product.nutrition.calories}
            </p>
          </div>
          <div className="rounded-[10px] bg-[#E7F2EA] p-4 text-center">
            <p className="text-xs font-medium text-[#2E5E3E]">Protéines</p>
            <p className="font-heading text-2xl font-extrabold text-secondary mt-1">
              {product.nutrition.proteinG} g
            </p>
          </div>
          <div className="rounded-[10px] bg-accent-soft p-4 text-center">
            <p className="text-xs font-medium text-[#7D5710]">Glucides</p>
            <p className="font-heading text-2xl font-extrabold text-ink mt-1">
              {product.nutrition.carbsG} g
            </p>
            <p className="text-[11px] text-ink-muted">Nets : {netCarbs} g</p>
          </div>
          <div className="rounded-[10px] bg-surface-warm/80 p-4 text-center">
            <p className="text-xs font-medium text-ink-muted">Lipides</p>
            <p className="font-heading text-2xl font-extrabold text-ink mt-1">
              {product.nutrition.fatG} g
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 border-t border-border pt-4 text-sm">
          <div>
            <span className="text-ink-muted">Fibres : </span>
            <strong className="text-ink">{product.nutrition.fiberG} g</strong>
          </div>
          <div>
            <span className="text-ink-muted">Sucres : </span>
            <strong className="text-ink">{product.nutrition.sugarG} g</strong>
          </div>
          <div>
            <span className="text-ink-muted">Sodium : </span>
            <strong className="text-ink">{product.nutrition.sodiumMg} mg</strong>
          </div>
        </div>
      </section>

      {product.chefTip && (
        <aside className="rounded-[12px] border border-secondary/35 bg-[#EEF5F0] p-6 flex gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
            <ChefHat className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-heading text-sm font-extrabold uppercase tracking-wide text-secondary">
              Astuce du chef
            </p>
            <p className="text-base text-ink/90 mt-1 leading-relaxed">{product.chefTip}</p>
          </div>
        </aside>
      )}

      {/* Contextual Nutritional Analysis & Internal Linking */}
      <section className="editorial-card p-6 sm:p-8 space-y-6">
        <h2 className="text-2xl font-extrabold text-ink">
          Analyse nutritionnelle &amp; conseils pour commander {product.name}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-base font-extrabold text-ink">
              Équilibre calories, protéines &amp; sodium
            </h3>
            <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
              Pour une portion standard ({product.nutrition.servingSize}),{" "}
              <strong>{product.name}</strong> représente{" "}
              <strong>{Math.round((product.nutrition.calories / 2000) * 100)} %</strong> d&apos;un
              apport journalier de référence de 2 000 kcal et{" "}
              <strong>{Math.round((product.nutrition.sodiumMg / 2300) * 100)} %</strong> de la
              limite quotidienne recommandée en sodium (2 300 mg).{" "}
              {product.nutrition.proteinG >= 15
                ? `Avec ${product.nutrition.proteinG} g de protéines par portion (${Math.round(
                    (product.nutrition.proteinG / Math.max(1, product.nutrition.calories)) * 100
                  )} g pour 100 kcal), c'est un pilier efficace pour atteindre un objectif hyperprotéiné.`
                : netCarbs <= 5
                  ? `Avec seulement ${netCarbs} g de glucides nets, cet ingrédient s'intègre facilement dans un bol faible en glucides ou cétogène.`
                  : `Ses ${product.nutrition.fiberG} g de fibres contribuent à la satiété et abaissent la charge glucidique à ${netCarbs} g de glucides nets.`}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-extrabold text-ink">
              Guides &amp; outils associés à {product.name}
            </h3>
            <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
              Testez l&apos;impact exact de {product.name} sur votre repas complet dans notre{" "}
              <Link
                href={routes.calculator()}
                className="font-semibold text-primary underline underline-offset-4"
              >
                calculateur de calories Chipotle
              </Link>{" "}
              ou comparez son tarif et ses macros aux autres ingrédients sur la{" "}
              <Link
                href={routes.prices()}
                className="font-semibold text-primary underline underline-offset-4"
              >
                grille complète des prix US ($)
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {product.dietaryTags.includes("riche-en-proteines") && (
                <Link
                  href={routes.subcategory("nutrition-et-calculateur", "prise-de-masse")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Guide Prise de masse (High Protein)
                </Link>
              )}
              {product.dietaryTags.includes("faible-calorie") && (
                <Link
                  href={routes.subcategory("nutrition-et-calculateur", "perte-de-poids")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Commandes Perte de poids (&lt; 500 kcal)
                </Link>
              )}
              {product.dietaryTags.includes("keto") && (
                <Link
                  href={routes.subcategory("nutrition-et-calculateur", "keto-et-low-carb")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Menu Keto &amp; Low-Carb
                </Link>
              )}
              {product.dietaryTags.includes("sans-gluten") && (
                <Link
                  href={routes.subcategory("regimes-speciaux-et-allergenes", "sans-gluten")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Guide Sans Gluten Chipotle
                </Link>
              )}
              {product.dietaryTags.includes("vegan") && (
                <Link
                  href={routes.subcategory("regimes-speciaux-et-allergenes", "vegan")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Options 100 % Vegan Chipotle
                </Link>
              )}
              {product.dietaryTags.includes("vegetarien") && (
                <Link
                  href={routes.subcategory("regimes-speciaux-et-allergenes", "vegetarien")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Menu Végétarien Chipotle
                </Link>
              )}
              {product.dietaryTags.includes("halal-friendly") && (
                <Link
                  href={routes.subcategory("regimes-speciaux-et-allergenes", "halal")}
                  className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface-warm/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                >
                  Guide Alternatives Halal Chipotle
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Direct Side-by-Side Comparison with Peer Options in Same Group */}
      {groupPeers.length >= 2 && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-ink">
              Comparer {product.name} aux autres {GROUP_LABELS_PLURAL[product.group] ?? GROUP_LABELS[product.group].toLowerCase()}
            </h2>
            <p className="text-sm text-ink-muted">
              Comparatif direct par portion standard (trié par calories) pour arbitrer rapidement
              entre les alternatives de la même famille.
            </p>
          </div>
          <div className="editorial-card overflow-hidden">
            <div className="table-scroll">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-warm/70 text-xs font-bold uppercase tracking-wider text-ink-muted">
                    <th scope="col" className="px-4 py-3">
                      Ingrédient
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Prix US
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Calories
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Protéines
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Glucides nets
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Lipides
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Sodium
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {groupPeers.map((peer) => {
                    const isCurrent = peer.slug === product.slug;
                    const peerNetCarbs = Math.max(0, peer.nutrition.carbsG - peer.nutrition.fiberG);
                    return (
                      <tr
                        key={peer.id}
                        className={isCurrent ? "bg-accent-soft/45 font-semibold" : "hover:bg-surface-warm/35"}
                      >
                        <td className="px-4 py-3 text-ink">
                          {isCurrent ? (
                            <span className="inline-flex items-center gap-2">
                              <span>{peer.name}</span>
                              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                                Actuel
                              </span>
                            </span>
                          ) : (
                            <Link
                              href={routes.product(peer.slug)}
                              className="font-semibold text-primary hover:underline underline-offset-4"
                            >
                              {peer.name}
                            </Link>
                          )}
                        </td>
                        <td className="px-4 py-3 text-ink-muted">
                          {peer.includedInEntree ? "Inclus" : formatUsd(peer.priceUsd)}
                        </td>
                        <td className="px-4 py-3 text-ink">{peer.nutrition.calories} kcal</td>
                        <td className="px-4 py-3 text-secondary font-semibold">
                          {peer.nutrition.proteinG} g
                        </td>
                        <td className="px-4 py-3 text-ink-muted">{peerNetCarbs} g</td>
                        <td className="px-4 py-3 text-ink-muted">{peer.nutrition.fatG} g</td>
                        <td className="px-4 py-3 text-ink-muted">{peer.nutrition.sodiumMg} mg</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <AdSlot placement="product-in-content" />

      {/* Product-specific factual FAQ + FAQPage JSON-LD */}
      <FaqAccordion
        items={productFaq}
        heading={`Questions fréquentes sur ${product.name}`}
      />

      {/* Related Products */}
      <section className="space-y-5">
        <h2 className="text-2xl font-extrabold text-ink">Ingrédients &amp; plats similaires</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <Link
              key={item.id}
              href={routes.product(item.slug)}
              className="editorial-card editorial-card-interactive overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full bg-surface-warm">
                <ProductImage
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex flex-1 flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    {GROUP_LABELS[item.group]}
                  </p>
                  <h3 className="text-sm font-extrabold text-ink mt-0.5">{item.name}</h3>
                  <p className="text-xs text-ink-muted mt-1">
                    {item.nutrition.calories} kcal · {item.nutrition.proteinG} g prot
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                  Voir la fiche
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <p className="text-xs text-ink-muted border-t border-border pt-5">
        {siteConfig.priceDisclaimer}
      </p>
    </div>
  );
}
