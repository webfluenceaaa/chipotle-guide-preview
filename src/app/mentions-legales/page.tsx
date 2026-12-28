import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getStaticPageMeta } from "@/content/registry";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LegalPageNav } from "@/components/layout/LegalPageNav";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.legal());
  return buildPageMetadata({
    title: page?.seo.title ?? "Mentions légales & Avertissements",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.legal(),
  });
}

export default function LegalPage() {
  const page = getStaticPageMeta(routes.legal());

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "WebPage",
          name: page?.name ?? "Mentions légales & Avertissements",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.legal(),
          updatedAt: page?.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: routes.home() },
          { label: "Mentions légales & Avertissements", href: routes.legal() },
        ]}
      />

      <div className="space-y-3">
        <FreshnessBadge dateIso="2026-12-28" label="Dernière mise à jour légale" />
        <h1 className="fluid-page-title font-extrabold text-ink">
          Mentions légales &amp; Avertissements
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Identification de l&apos;éditeur, déclaration de non-affiliation, propriété intellectuelle
          et avertissements essentiels sur les prix, la nutrition et les allergènes.
        </p>
      </div>

      <LegalPageNav currentPath={routes.legal()} />

      <div className="editorial-card border-primary/30 bg-[#FCEAE9]/45 p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-sm leading-relaxed">
          <p className="font-extrabold text-ink">{siteConfig.disclaimer}</p>
          <p className="text-ink/85">
            Ce site n&apos;est ni un restaurant, ni un service de commande en ligne, ni un canal de
            support officiel de l&apos;enseigne Chipotle.
          </p>
        </div>
      </div>

      <div className="editorial-card p-6 sm:p-8 space-y-7 text-base text-ink/90 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">1. Éditeur &amp; publication</h2>
          <p>
            Le site <strong>{siteConfig.name}</strong> (accessible à l&apos;adresse{" "}
            <code>{siteConfig.url}</code>) est un guide éditorial indépendant en langue française
            consacré aux menus, tarifs moyens américains et valeurs nutritionnelles de la chaîne
            Chipotle Mexican Grill.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              <strong>Équipe éditoriale :</strong> Rédaction {siteConfig.name}
            </li>
            <li>
              <strong>Contact email :</strong>{" "}
              <span className="font-semibold text-primary">{siteConfig.contactEmail}</span>
            </li>
            <li>
              <strong>Formulaire de contact :</strong>{" "}
              <Link href={routes.contact()} className="font-semibold text-primary underline underline-offset-4">
                accéder au formulaire de contact de Chipotle Guide
              </Link>
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            2. Clause de non-affiliation &amp; marques citées
          </h2>
          <p className="font-semibold text-ink">{siteConfig.disclaimer}</p>
          <p>
            Les noms commerciaux, marques déposées et logos éventuellement mentionnés — notamment{" "}
            <em>Chipotle</em>, <em>Chipotle Mexican Grill</em>, <em>Sofritas</em>,{" "}
            <em>Lifestyle Bowls</em>, <em>Chipotle Rewards</em>, <em>Uber Eats</em> et{" "}
            <em>DoorDash</em> — demeurent la propriété exclusive de leurs détenteurs respectifs. Ils
            sont cités uniquement à des fins d&apos;identification, d&apos;information et de
            comparaison éditoriale.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            3. Avertissement sur les prix américains ($)
          </h2>
          <p>{siteConfig.priceDisclaimer}</p>
          <p>
            Les suppléments (double viande, guacamole, queso blanco) et les tarifs pratiqués en
            livraison ou dans certaines zones (aéroports, grandes métropoles) peuvent différer des
            estimations moyennes publiées sur ce site. Seul le prix affiché en restaurant ou dans
            l&apos;application officielle Chipotle au moment du paiement fait foi.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            4. Avertissement nutritionnel, santé, allergènes et halal
          </h2>
          <p>
            Les informations nutritionnelles (calories, protéines, glucides, lipides, fibres,
            sodium) ainsi que les classifications diététiques (keto, perte de poids, prise de masse,
            vegan, végétarien, sans gluten) sont fournies à titre purement informatif. Elles ne
            remplacent en aucun cas l&apos;avis d&apos;un médecin ou d&apos;un diététicien.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              <strong>Allergies sévères &amp; maladie cœliaque :</strong> les ingrédients étant
              servis sur une ligne de préparation ouverte et partagée, un risque de contamination
              croisée (notamment blé/gluten, produits laitiers ou soja) existe toujours. Signalez
              systématiquement toute allergie sévère au personnel avant la préparation.
            </li>
            <li>
              <strong>Précision sur le halal :</strong> aux États-Unis, les viandes Chipotle ne sont
              pas certifiées halal. Nos pages dédiées proposent exclusivement des alternatives
              végétales transparentes.
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">5. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des textes originaux, tableaux comparatifs, fiches synthétiques, code
            source du calculateur et illustrations/photographies propres à {siteConfig.name} est
            protégé par les lois relatives à la propriété intellectuelle. Toute reproduction ou
            rediffusion commerciale sans autorisation écrite préalable est interdite.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            6. Liens utiles &amp; cadres complémentaires
          </h2>
          <p>
            Pour consulter les règles d&apos;usage du site, la protection de vos données et notre
            politique sans cookies publicitaires, rendez-vous sur :
          </p>
          <ul className="list-disc pl-5 space-y-1 text-ink/85">
            <li>
              <Link href={routes.terms()} className="font-semibold text-primary underline underline-offset-4">
                Conditions générales d&apos;utilisation (CGU)
              </Link>
            </li>
            <li>
              <Link href={routes.privacy()} className="font-semibold text-primary underline underline-offset-4">
                Politique de confidentialité (RGPD)
              </Link>
            </li>
            <li>
              <Link href={routes.cookies()} className="font-semibold text-primary underline underline-offset-4">
                Politique relative aux cookies &amp; traceurs
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
