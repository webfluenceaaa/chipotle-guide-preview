import Image from "next/image";
import Link from "next/link";
import { Calculator, DollarSign, Sparkles, ArrowRight, Flame, ShieldCheck, BookOpen } from "lucide-react";
import { siteConfig, withBasePath } from "@/config/site";
import { routes } from "@/config/routes";
import {
  getPublishedCategories,
  getFeaturedProducts,
  getPublishedArticles,
  getStaticPageMeta,
} from "@/content/registry";
import { buildOrganizationJsonLd, buildPageMetadata, buildWebsiteJsonLd } from "@/lib/seo";
import { formatUsd } from "@/lib/format";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { DietaryBadge } from "@/components/ui/DietaryBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LeadMagnetForm } from "@/components/ui/LeadMagnetForm";
import { ProductImage } from "@/components/ui/ProductImage";
import { JsonLd } from "@/components/ui/JsonLd";
import { AdSlot } from "@/components/ads/AdSlot";

export async function generateMetadata() {
  const page = getStaticPageMeta("/");
  return buildPageMetadata({
    title: page?.seo.title ?? siteConfig.name,
    description: page?.seo.description ?? siteConfig.description,
    path: "/",
    noindex: page?.seo.noindex,
    image: "/images/hero-bowl.webp",
  });
}

const TOP_SEARCHES = [
  { label: "Calculateur Calories", href: routes.calculator() },
  { label: "Poulet grillé (32g prot)", href: routes.product("poulet-grille-chicken") },
  { label: "Prix US 2026 ($)", href: routes.prices() },
  { label: "Commandes < 500 kcal", href: routes.article("top-10-commandes-moins-500-calories") },
  { label: "Options Keto", href: routes.subcategory("nutrition-et-calculateur", "keto-et-low-carb") },
  { label: "Menu Secret", href: routes.secretMenu() },
];

export default function HomePage() {
  const categories = getPublishedCategories();
  const featuredProducts = getFeaturedProducts().slice(0, 6);
  const featuredArticles = getPublishedArticles().filter((a) => a.featured).slice(0, 4);
  const pageMeta = getStaticPageMeta("/");

  return (
    <div className="space-y-16 sm:space-y-20 pb-8">
      <JsonLd data={buildWebsiteJsonLd()} />
      <JsonLd data={buildOrganizationJsonLd()} />
      {/* HERO SECTION */}
      <section className="border-b border-border/70 bg-gradient-to-b from-surface-warm/60 via-bg to-bg">
        <div className="site-container py-8 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <FreshnessBadge dateIso={siteConfig.dataLastUpdated} label="Prix & macros vérifiés" />

              <h1 className="fluid-hero-title font-extrabold text-ink tracking-tight">
                Le guide complet du menu Chipotle, des prix US et des calories.
              </h1>

              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
                Comparez les prix moyens en dollars ($), calculez vos macros en temps réel dans la
                file d&apos;attente et découvrez les meilleures astuces du menu secret sans mauvaises
                surprises.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={routes.calculator()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-primary px-6 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-primary-hover transition-colors"
                >
                  <Calculator className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Ouvrir le Calculateur
                </Link>
                <Link
                  href={routes.prices()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-6 text-sm sm:text-base font-bold text-ink hover:bg-surface-warm transition-colors"
                >
                  <DollarSign className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  Voir les Prix US ($)
                </Link>
              </div>

              {/* Top searches */}
              <div className="pt-2 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Recherches populaires :
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOP_SEARCHES.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[16px] border border-border bg-surface shadow-lg aspect-[16/10]">
                <Image
                  src={withBasePath("/images/hero-bowl.webp")}
                  alt="Bol burrito Chipotle composé de poulet grillé, riz citron-coriandre, haricots noirs, maïs rôti et guacamole"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="hidden sm:block absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto rounded-[12px] bg-surface/95 backdrop-blur-sm border border-border px-4 py-3 shadow-md">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Exemple : Bowl Chicken Classique
                  </p>
                  <p className="font-heading text-sm sm:text-base font-extrabold text-ink">
                    ~9,85 $ HT · 665 kcal · 50 g protéines
                  </p>
                </div>
              </div>
              <div className="sm:hidden mt-3 rounded-[12px] bg-surface border border-border px-4 py-2.5 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  Exemple : Bowl Chicken Classique
                </p>
                <p className="font-heading text-sm font-extrabold text-ink">
                  ~9,85 $ HT · 665 kcal · 50 g protéines
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK VALUE STRIP */}
      <section className="site-container">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="editorial-card p-5 flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#FCEAE9] text-primary">
              <Flame className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-base font-extrabold text-ink">Macros précises</h2>
              <p className="text-sm text-ink-muted">
                Calories, protéines, glucides nets, fibres et sodium pour chaque portion.
              </p>
            </div>
          </div>
          <div className="editorial-card p-5 flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E7F2EA] text-secondary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-base font-extrabold text-ink">Guide 100 % indépendant</h2>
              <p className="text-sm text-ink-muted">
                Prix moyens US hors taxes en dollars ($), sans promesse mensongère.
              </p>
            </div>
          </div>
          <div className="editorial-card p-5 flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft text-[#7D5710]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-heading text-base font-extrabold text-ink">Adapté à tous les écrans</h2>
              <p className="text-sm text-ink-muted">
                Mobile, tablette, ordinateur et TV : consultez vos macros confortablement partout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY PILLARS */}
      <section className="site-container space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Explorer le guide</p>
            <h2 className="fluid-section-title font-extrabold text-ink mt-1">
              Nos 5 piliers thématiques
            </h2>
          </div>
          <Link
            href={routes.prices()}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
          >
            Voir tout le tableau comparatif
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={routes.category(cat.slug)}
              className="editorial-card editorial-card-interactive overflow-hidden flex flex-col"
            >
              <div className="relative h-44 w-full bg-surface-warm">
                <Image
                  src={withBasePath(cat.image)}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex flex-1 flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-extrabold text-ink">{cat.name}</h3>
                  <p className="text-sm text-ink-muted line-clamp-2">{cat.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                  Découvrir
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
          {/* Secret Menu Direct Hub Card */}
          <Link
            href={routes.secretMenu()}
            className="editorial-card editorial-card-interactive overflow-hidden flex flex-col bg-footer text-white border-footer"
          >
            <div className="p-6 flex flex-1 flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-accent">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Hors-carte
                </span>
                <h3 className="text-2xl font-extrabold text-white">Le Guide Ultime du Menu Secret</h3>
                <p className="text-sm text-[#CFC4BA] leading-relaxed">
                  Bol Anabolique 79 g protéines, Nachos maison, Quesarito, Bol Sèche 410 kcal : tous
                  les scripts exacts prêts à copier pour la caisse.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                Explorer les commandes secrètes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <div className="site-container">
        <AdSlot placement="home-between-sections" />
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="site-container space-y-6 cv-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              Fiches nutritionnelles
            </p>
            <h2 className="fluid-section-title font-extrabold text-ink mt-1">
              Les incontournables du menu
            </h2>
          </div>
          <Link
            href={routes.category("menu-et-prix")}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
          >
            Toutes les fiches
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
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
                      <span className="block text-ink-muted">Protéines</span>
                      <strong className="text-secondary">{product.nutrition.proteinG} g</strong>
                    </div>
                    <div>
                      <span className="block text-ink-muted">Glucides</span>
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

      {/* FEATURED GUIDES */}
      <section className="site-container space-y-6 cv-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Stratégies & Recettes
            </p>
            <h2 className="fluid-section-title font-extrabold text-ink mt-1">
              Guides les plus lus
            </h2>
          </div>
          <Link
            href={routes.category("menu-secret-et-astuces")}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
          >
            Tous les guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {featuredArticles.map((article) => (
            <Link
              key={article.id}
              href={routes.article(article.slug)}
              className="editorial-card editorial-card-interactive overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="relative h-44 sm:h-auto sm:w-44 shrink-0 bg-surface-warm">
                <Image
                  src={withBasePath(article.image)}
                  alt={article.imageAlt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 640px) 100vw, 176px"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex flex-1 flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    {article.badge && (
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-bold text-[#7D5710]">
                        {article.badge}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      {article.readingTimeMinutes} min
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-ink leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-ink-muted line-clamp-2">{article.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                  Lire le guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* LEAD MAGNET */}
      <div className="site-container cv-auto">
        <LeadMagnetForm />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AdSlot placement="home-before-faq" />
      </div>

      {/* FAQ */}
      {pageMeta && pageMeta.faq.length > 0 && (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 cv-auto">
          <FaqAccordion items={pageMeta.faq} />
        </div>
      )}
    </div>
  );
}
