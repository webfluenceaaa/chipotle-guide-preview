import Link from "next/link";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getPublishedProducts, getStaticPageMeta } from "@/content/registry";
import { buildPageMetadata, buildWebApplicationJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CalorieCalculator } from "@/components/calculator/CalorieCalculator";
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.calculator());
  return buildPageMetadata({
    title: page?.seo.title ?? "Calculateur de Calories Chipotle",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.calculator(),
    noindex: page?.seo.noindex,
    image: "/images/hero-bowl.webp",
  });
}

const BENCHMARK_ORDERS = [
  {
    goal: "Perte de poids (Sèche)",
    combo: "Laitue romaine + Poulet grillé + Haricots noirs + Double Fajitas + Tomatillo-Green Salsa",
    calories: "395 kcal",
    protein: "42 g",
    netCarbs: "23 g",
    price: "~9,85 $ HT",
    href: routes.subcategory("nutrition-et-calculateur", "perte-de-poids"),
    linkLabel: "Voir le guide Perte de poids",
  },
  {
    goal: "Keto / Low-Carb",
    combo: "Laitue romaine + Carnitas + Guacamole + Fromage + Crème aigre + Fresh Tomato Salsa",
    calories: "690 kcal",
    protein: "31 g",
    netCarbs: "10 g",
    price: "~13,45 $ HT",
    href: routes.subcategory("nutrition-et-calculateur", "keto-et-low-carb"),
    linkLabel: "Voir le guide Keto",
  },
  {
    goal: "Prise de masse (High Protein)",
    combo: "Burrito Bowl + Double Poulet + Riz brun + Double Haricots noirs + Fromage + Fresh Tomato Salsa",
    calories: "975 kcal",
    protein: "86 g",
    netCarbs: "71 g",
    price: "~13,80 $ HT",
    href: routes.subcategory("nutrition-et-calculateur", "prise-de-masse"),
    linkLabel: "Voir le guide Prise de masse",
  },
] as const;

export default function CalculatorPage() {
  const products = getPublishedProducts();
  const page = getStaticPageMeta(routes.calculator());

  return (
    <div className="site-container py-8 sm:py-12 space-y-10">
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: page?.name ?? "Calculateur de Calories et Macros Chipotle",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.calculator(),
        })}
      />
      <div>
        <Breadcrumbs
          items={[
            { label: "Accueil", href: routes.home() },
            { label: "Calculateur de Calories", href: routes.calculator() },
          ]}
        />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <h1 className="fluid-page-title font-extrabold text-ink">
              Calculateur de Calories &amp; Macros Chipotle
            </h1>
            <p className="text-base sm:text-lg text-ink-muted">
              Assemblez votre bowl, burrito ou salade ingrédient par ingrédient pour suivre vos
              calories, protéines, glucides nets, allergènes et estimer votre prix moyen aux
              États-Unis en dollars ($).
            </p>
          </div>
          <FreshnessBadge dateIso={siteConfig.dataLastUpdated} />
        </div>
      </div>

      <CalorieCalculator products={products} />

      {/* Quick Benchmark Table: 3 Goal-Oriented Orders Compared */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="fluid-section-title font-extrabold text-ink">
            Repères pratiques : 3 exemples de commandes comparées
          </h2>
          <p className="text-sm sm:text-base text-ink-muted">
            Trois profils concrets pour situer rapidement votre propre composition selon votre
            objectif.
          </p>
        </div>
        <div className="editorial-card overflow-hidden">
          <div className="table-scroll">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-warm/70 text-xs font-bold uppercase tracking-wider text-ink-muted">
                  <th scope="col" className="px-4 py-3">
                    Objectif
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Composition type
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
                    Budget US
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {BENCHMARK_ORDERS.map((row) => (
                  <tr key={row.goal} className="hover:bg-surface-warm/35">
                    <td className="px-4 py-3.5 font-bold text-ink">
                      <div>{row.goal}</div>
                      <Link
                        href={row.href}
                        className="text-xs font-semibold text-primary hover:underline underline-offset-4"
                      >
                        {row.linkLabel}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.combo}</td>
                    <td className="px-4 py-3.5 font-semibold text-ink">{row.calories}</td>
                    <td className="px-4 py-3.5 font-semibold text-secondary">{row.protein}</td>
                    <td className="px-4 py-3.5 text-ink-muted">{row.netCarbs}</td>
                    <td className="px-4 py-3.5 font-semibold text-primary">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Practical Macros Reading Guide */}
      <section className="editorial-card p-6 sm:p-8 space-y-5">
        <h2 className="text-xl sm:text-2xl font-extrabold text-ink">
          Comment bien interpréter vos résultats avant de commander
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 text-sm text-ink/85 leading-relaxed">
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-extrabold text-ink">
              Portions standards (4 oz) vs comptoir
            </h3>
            <p>
              Les macros reposent sur la portion théorique de 4 oz (~113 g) pour la viande, le riz
              et les haricots. En restaurant, un service généreux à la cuillère peut faire varier le
              total de 10 % à 20 % : demandez « light » sur le riz ou la crème si vous suivez un
              déficit strict.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-extrabold text-ink">
              Glucides totaux vs glucides nets
            </h3>
            <p>
              Les glucides nets (glucides totaux − fibres) reflètent mieux l&apos;impact réel des
              ingrédients riches en fibres comme le guacamole (2 g nets) ou les haricots noirs
              (15 g nets). Retrouvez toutes les options compatibles dans notre{" "}
              <Link
                href={routes.subcategory("nutrition-et-calculateur", "keto-et-low-carb")}
                className="font-semibold text-primary underline underline-offset-4"
              >
                sélection Keto &amp; Low-Carb
              </Link>
              .
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-heading text-base font-extrabold text-ink">
              Surveiller le sodium &amp; les allergènes
            </h3>
            <p>
              Un bol complet peut atteindre 1 800 à 2 400 mg de sodium. Limitez le cumul de salsas,
              vérifiez les précautions dans notre{" "}
              <Link
                href={routes.category("regimes-speciaux-et-allergenes")}
                className="font-semibold text-primary underline underline-offset-4"
              >
                guide des régimes spéciaux et allergènes
              </Link>
              , comparez les coûts sur la{" "}
              <Link
                href={routes.prices()}
                className="font-semibold text-primary underline underline-offset-4"
              >
                grille des prix US
              </Link>{" "}
              ou inspirez-vous du{" "}
              <Link
                href={routes.secretMenu()}
                className="font-semibold text-primary underline underline-offset-4"
              >
                menu secret Chipotle
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="rounded-[12px] border border-border bg-surface-warm/60 p-4 text-xs sm:text-sm text-ink-muted">
        <strong className="text-ink">Note méthodologique :</strong> {siteConfig.priceDisclaimer}
      </div>

      <AdSlot placement="tool-below-calculator" />

      {page && page.faq.length > 0 && (
        <div className="max-w-4xl pt-4">
          <FaqAccordion items={page.faq} />
        </div>
      )}
    </div>
  );
}
