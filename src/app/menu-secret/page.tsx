import Image from "next/image";
import Link from "next/link";
import { Sparkles, Calculator, ArrowRight, BadgeDollarSign } from "lucide-react";
import { siteConfig, withBasePath } from "@/config/site";
import { routes } from "@/config/routes";
import { getSecretCombos, getStaticPageMeta } from "@/content/registry";
import { buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatUsdAlways } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { DietaryBadge } from "@/components/ui/DietaryBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LeadMagnetForm } from "@/components/ui/LeadMagnetForm";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.secretMenu());
  return buildPageMetadata({
    title: page?.seo.title ?? "Le Guide Ultime du Menu Secret Chipotle",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.secretMenu(),
    noindex: page?.seo.noindex,
    image: "/images/burrito-editorial.webp",
  });
}

export default function SecretMenuPage() {
  const combos = getSecretCombos();
  const page = getStaticPageMeta(routes.secretMenu());

  return (
    <div className="site-container py-8 sm:py-12 space-y-12">
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: page?.name ?? "Le Guide Ultime du Menu Secret Chipotle",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.secretMenu(),
          items: combos.map((c) => ({ name: c.name, path: routes.secretMenu() })),
        })}
      />
      <div>
        <Breadcrumbs
          items={[
            { label: "Accueil", href: routes.home() },
            { label: "Menu Secret", href: routes.secretMenu() },
          ]}
        />
        <div className="space-y-3 max-w-3xl">
          <FreshnessBadge dateIso={siteConfig.dataLastUpdated} />
          <h1 className="fluid-page-title font-extrabold text-ink pt-1">
            Le Guide Ultime du Menu Secret Chipotle
          </h1>
          <p className="text-base sm:text-lg text-ink-muted">
            Découvrez les meilleures combinaisons hors-carte et fitness avec le script exact en
            anglais à prononcer au comptoir, les calories calculées et le prix moyen en dollars ($).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3">
        {combos.map((combo) => (
          <article key={combo.id} className="editorial-card overflow-hidden flex flex-col">
            <div className="relative h-52 w-full bg-surface-warm">
              <Image
                src={withBasePath(combo.image)}
                alt={combo.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, (max-width: 1536px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-footer/90 px-3 py-1 text-xs font-bold text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {combo.badge}
              </span>
              <span className="absolute top-3 right-3 rounded-full bg-surface/95 px-3 py-1 text-xs font-extrabold text-primary border border-border">
                ~{formatUsdAlways(combo.estimatedPriceUsd)} HT
              </span>
            </div>

            <div className="p-5 sm:p-6 flex flex-1 flex-col justify-between gap-5">
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold text-ink">{combo.name}</h2>
                <p className="text-sm text-ink-muted">{combo.tagline}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-[10px] bg-surface-warm/80 p-3 text-center text-xs">
                  <div>
                    <span className="block text-ink-muted">Calories</span>
                    <strong className="text-ink">{combo.nutrition.calories}</strong>
                  </div>
                  <div>
                    <span className="block text-ink-muted">Prot.</span>
                    <strong className="text-secondary">{combo.nutrition.proteinG} g</strong>
                  </div>
                  <div>
                    <span className="block text-ink-muted">Gluc.</span>
                    <strong className="text-ink">{combo.nutrition.carbsG} g</strong>
                  </div>
                  <div>
                    <span className="block text-ink-muted">Lip.</span>
                    <strong className="text-ink">{combo.nutrition.fatG} g</strong>
                  </div>
                </div>

                <div className="rounded-[10px] border border-border bg-bg p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                    Script exact à dire en caisse
                  </p>
                  <p className="text-sm font-medium text-ink italic">{combo.orderScript}</p>
                </div>

                <p className="flex items-start gap-2 text-xs text-secondary font-semibold">
                  <BadgeDollarSign className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{combo.savingsTip}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60">
                <div className="flex flex-wrap gap-1.5">
                  {combo.dietaryTags.map((tag) => (
                    <DietaryBadge key={tag} tag={tag} compact />
                  ))}
                </div>
                <Link
                  href={routes.calculator()}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline underline-offset-4"
                >
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  Ajuster dans le calculateur
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Contextual Internal Links for Secret Menu Visitors */}
      <section className="editorial-card p-6 sm:p-7 space-y-4">
        <h2 className="text-xl font-extrabold text-ink">
          Ressources associées pour réussir votre commande hors-carte
        </h2>
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          Combinez ces scripts avec nos{" "}
          <Link
            href={routes.article("double-portion-viande-riz-sans-supplement")}
            className="font-semibold text-primary underline underline-offset-4"
          >
            astuces pour obtenir plus de viande et de riz sans supplément
          </Link>
          , vérifiez chaque supplément sur la{" "}
          <Link
            href={routes.prices()}
            className="font-semibold text-primary underline underline-offset-4"
          >
            grille des prix Chipotle aux États-Unis
          </Link>{" "}
          et optimisez vos points avec notre{" "}
          <Link
            href={routes.article("guide-programme-fidelite-chipotle-rewards")}
            className="font-semibold text-primary underline underline-offset-4"
          >
            guide du programme Chipotle Rewards
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href={routes.category("menu-secret-et-astuces")}
            className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-warm/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
          >
            Toutes nos astuces &amp; économies
          </Link>
          <Link
            href={routes.subcategory("nutrition-et-calculateur", "prise-de-masse")}
            className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-warm/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
          >
            Commandes Prise de masse (High Protein)
          </Link>
          <Link
            href={routes.subcategory("nutrition-et-calculateur", "perte-de-poids")}
            className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-warm/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
          >
            Repas légers Perte de poids
          </Link>
          <Link
            href={routes.subcategory("nutrition-et-calculateur", "keto-et-low-carb")}
            className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-warm/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
          >
            Menu Keto &amp; Low-Carb
          </Link>
          <Link
            href={routes.subcategory("regimes-speciaux-et-allergenes", "vegan")}
            className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-warm/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
          >
            Options Vegan &amp; Veggie Bowl
          </Link>
          <Link
            href={routes.subcategory("menu-et-prix", "quesadillas")}
            className="inline-flex min-h-[38px] items-center rounded-full border border-border bg-surface-warm/70 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-ink hover:border-primary/40 hover:text-primary transition-colors"
          >
            Guide des Quesadillas Chipotle
          </Link>
        </div>
      </section>

      <AdSlot placement="secret-menu-in-content" />

      <LeadMagnetForm />

      {page && page.faq.length > 0 && (
        <div className="max-w-4xl">
          <FaqAccordion items={page.faq} />
        </div>
      )}
    </div>
  );
}
