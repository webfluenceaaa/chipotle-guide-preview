import Link from "next/link";
import { Calculator, DollarSign, ShieldCheck, Utensils } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getStaticPageMeta } from "@/content/registry";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LegalPageNav } from "@/components/layout/LegalPageNav";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.about());
  return buildPageMetadata({
    title: page?.seo.title ?? "À propos & Méthodologie",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.about(),
  });
}

export default function AboutPage() {
  const page = getStaticPageMeta(routes.about());

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "AboutPage",
          name: page?.name ?? "À propos & Méthodologie",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.about(),
          updatedAt: page?.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: routes.home() },
          { label: "À propos & Méthodologie", href: routes.about() },
        ]}
      />

      <div className="space-y-3">
        <FreshnessBadge dateIso={siteConfig.dataLastUpdated} label="Données vérifiées" />
        <h1 className="fluid-page-title font-extrabold text-ink">
          À propos de Chipotle Guide &amp; Méthodologie
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Pourquoi ce guide indépendant existe, comment nous vérifions nos prix américains en
          dollars ($) et sur quelles bases reposent nos fiches nutritionnelles.
        </p>
      </div>

      <LegalPageNav currentPath={routes.about()} />

      <div className="editorial-card p-6 sm:p-8 space-y-7 text-base text-ink/90 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">1. Notre mission éditoriale</h2>
          <p>
            <strong>{siteConfig.name}</strong> est un média éditorial indépendant en français conçu
            pour les voyageurs francophones aux États-Unis, les étudiants expatriés, les sportifs
            suivant leurs macronutriments et les amateurs de cuisine mexicaine qui souhaitent
            commander chez Chipotle Mexican Grill en toute connaissance de cause.
          </p>
          <p>
            Devant le comptoir, la personnalisation quasi infinie (formats, protéines, riz,
            haricots, salsas, suppléments) rend difficile l&apos;estimation rapide du prix final et
            des calories réelles. Notre objectif est de rendre ces informations immédiatement
            lisibles, comparables et exploitables en quelques secondes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            2. Origine et méthodologie des prix US ($)
          </h2>
          <p>
            Les tarifs affichés dans notre{" "}
            <Link href={routes.prices()} className="font-semibold text-primary underline underline-offset-4">
              grille comparative des prix
            </Link>{" "}
            et dans chaque fiche produit représentent des{" "}
            <strong>moyennes nationales indicatives relevées aux États-Unis hors taxes</strong>{" "}
            (<em>sales tax</em> variable selon l&apos;État et la municipalité, de 0 % à plus de
            10 %).
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              <strong>Écarts géographiques :</strong> les restaurants situés à New York, San
              Francisco, Los Angeles, en aéroport ou sur certains campus universitaires appliquent
              souvent un tarif supérieur de 10 % à 25 % à la moyenne nationale.
            </li>
            <li>
              <strong>Livraison vs comptoir :</strong> les applications de livraison tierces (Uber
              Eats, DoorDash) majorent généralement le prix de chaque article de 15 % à 30 % avant
              frais de service et pourboire (voir notre{" "}
              <Link
                href={routes.article("comparatif-sur-place-app-chipotle-uber-eats")}
                className="font-semibold text-primary underline underline-offset-4"
              >
                comparatif sur place / app / livraison
              </Link>
              ).
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            3. Calcul des calories, macros et allergènes
          </h2>
          <p>
            Les valeurs énergétiques (calories, protéines, glucides totaux, fibres, glucides nets,
            lipides et sodium) reposent sur les portions standards de référence (notamment 4 oz soit
            environ 113 g pour une portion standard de protéine, de riz ou de haricots).
          </p>
          <p>
            Parce que les plats Chipotle sont assemblés à la cuillère devant vous, une portion
            servie en restaurant peut varier de 10 % à 25 % par rapport au poids théorique. Les
            indications d&apos;allergènes et de compatibilité (sans gluten, vegan, végétarien, keto,
            alternatives halal) incluent systématiquement un rappel sur les risques de contact
            croisé en cuisine.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            4. Indépendance éditoriale &amp; actualisation
          </h2>
          <p className="font-semibold text-primary">{siteConfig.disclaimer}</p>
          <p>
            Nos contenus sont rédigés de manière indépendante, sans commande ni validation de
            l&apos;enseigne. Chaque page affiche la date de dernière vérification des données et
            toute modification tarifaire ou nutritionnelle signalée par nos lecteurs est vérifiée
            avant mise à jour.
          </p>
        </section>

        <section className="space-y-3 pt-2 border-t border-border/70">
          <h2 className="text-xl font-extrabold text-ink">5. Explorer nos outils principaux</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Link
              href={routes.calculator()}
              className="editorial-card editorial-card-interactive p-4 flex items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FCEAE9] text-primary">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-ink text-sm">Calculateur de Calories</p>
                <p className="text-xs text-ink-muted">Composer un bowl et suivre ses macros</p>
              </div>
            </Link>
            <Link
              href={routes.prices()}
              className="editorial-card editorial-card-interactive p-4 flex items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E7F2EA] text-secondary">
                <DollarSign className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-ink text-sm">Grille des Prix US ($)</p>
                <p className="text-xs text-ink-muted">Comparer et trier les 26 ingrédients</p>
              </div>
            </Link>
            <Link
              href={routes.category("regimes-speciaux-et-allergenes")}
              className="editorial-card editorial-card-interactive p-4 flex items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-[#7D5710]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-ink text-sm">Régimes &amp; Allergènes</p>
                <p className="text-xs text-ink-muted">Vegan, sans gluten, keto et halal</p>
              </div>
            </Link>
            <Link
              href={routes.contact()}
              className="editorial-card editorial-card-interactive p-4 flex items-center gap-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-warm text-ink">
                <Utensils className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-ink text-sm">Signaler une mise à jour</p>
                <p className="text-xs text-ink-muted">Prix constaté ou suggestion d&apos;astuce</p>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
