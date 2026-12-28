import Link from "next/link";
import { Calculator } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getPublishedProducts, getStaticPageMeta } from "@/content/registry";
import { buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PriceMatrixTable } from "@/components/pricing/PriceMatrixTable";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.prices());
  return buildPageMetadata({
    title: page?.seo.title ?? "Grille des Prix Chipotle US ($)",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.prices(),
    noindex: page?.seo.noindex,
    image: "/images/burrito-editorial.webp",
  });
}

export default function PricesPage() {
  const products = getPublishedProducts();
  const page = getStaticPageMeta(routes.prices());

  return (
    <div className="site-container py-8 sm:py-12 space-y-10">
      <JsonLd
        data={buildCollectionPageJsonLd({
          name: page?.name ?? "Grille Complète des Prix Chipotle US",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.prices(),
          items: products.map((p) => ({ name: p.name, path: routes.product(p.slug) })),
        })}
      />
      <div>
        <Breadcrumbs
          items={[
            { label: "Accueil", href: routes.home() },
            { label: "Grille des Prix US ($)", href: routes.prices() },
          ]}
        />
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <FreshnessBadge dateIso={siteConfig.dataLastUpdated} label="Dernière mise à jour des prix" />
            <h1 className="fluid-page-title font-extrabold text-ink pt-1">
              Grille complète des prix Chipotle aux États-Unis ($)
            </h1>
            <p className="text-base sm:text-lg text-ink-muted">
              Comparez et triez chaque protéine, base, garniture et accompagnement par tarif moyen
              en dollars (HT), calories, grammes de protéines ou glucides.
            </p>
          </div>
          <Link
            href={routes.calculator()}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover transition-colors"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Simuler ma commande
          </Link>
        </div>
      </div>

      <PriceMatrixTable products={products} />

      {/* Clear US Pricing Breakdown */}
      <section className="editorial-card p-6 sm:p-8 space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-ink">
          Comment fonctionne la tarification Chipotle aux États-Unis ?
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 text-sm text-ink/85 leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-extrabold text-ink">
              1. Le prix dépend de la protéine, pas du format
            </h3>
            <p>
              Un Burrito, un Burrito Bowl, une Salade ou un lot de 3 Tacos sont facturés au{" "}
              <strong>même tarif de base</strong>, déterminé par la protéine principale (ex. Poulet
              ou Sofritas autour de 9,85 $ HT ; Steak ou Barbacoa autour de 11,25 $ HT). En cas de
              commande moitié-moitié, le prix appliqué est celui de la viande la plus chère.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-extrabold text-ink">
              2. Garnitures gratuites vs suppléments payants
            </h3>
            <p>
              Riz blanc ou brun, haricots noirs ou pinto, légumes fajitas, salsas fraîches, fromage
              Monterey Jack, crème aigre et laitue sont <strong>inclus sans surcoût</strong> (y
              compris en portion « extra »). Les principaux suppléments sont le guacamole (~2,95 $,
              gratuit en Veggie), le queso blanco (~1,75 $) et la double viande (+3,95 $ à +5,25 $).
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-extrabold text-ink">
              3. Taxes locales (sales tax), livraison &amp; fidélité
            </h3>
            <p>
              Tous les prix affichés en restaurant aux États-Unis sont hors taxes (ajoutez 0 % à
              plus de 10 % selon l&apos;État). Sur Uber Eats ou DoorDash, les articles sont souvent
              majorés de 15 % à 30 % avant frais : consultez notre{" "}
              <Link
                href={routes.article("comparatif-sur-place-app-chipotle-uber-eats")}
                className="font-semibold text-primary underline underline-offset-4"
              >
                comparatif sur place vs application vs livraison
              </Link>
              , réduisez l&apos;addition via le{" "}
              <Link
                href={routes.article("guide-programme-fidelite-chipotle-rewards")}
                className="font-semibold text-primary underline underline-offset-4"
              >
                programme Chipotle Rewards
              </Link>{" "}
              ou parcourez tous les formats dans{" "}
              <Link
                href={routes.category("menu-et-prix")}
                className="font-semibold text-primary underline underline-offset-4"
              >
                notre guide Menu &amp; Prix
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="rounded-[12px] border border-border bg-surface-warm/60 p-4 text-xs sm:text-sm text-ink-muted">
        <strong className="text-ink">À propos de ces tarifs :</strong> {siteConfig.priceDisclaimer}
      </div>

      <AdSlot placement="tool-below-prices" />

      {page && page.faq.length > 0 && (
        <div className="max-w-4xl pt-4">
          <FaqAccordion items={page.faq} />
        </div>
      )}
    </div>
  );
}
