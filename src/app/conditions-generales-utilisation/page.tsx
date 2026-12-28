import Link from "next/link";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getStaticPageMeta } from "@/content/registry";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LegalPageNav } from "@/components/layout/LegalPageNav";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.terms());
  return buildPageMetadata({
    title: page?.seo.title ?? "Conditions générales d'utilisation (CGU)",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.terms(),
  });
}

export default function TermsPage() {
  const page = getStaticPageMeta(routes.terms());

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "WebPage",
          name: page?.name ?? "Conditions générales d'utilisation",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.terms(),
          updatedAt: page?.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: routes.home() },
          { label: "Conditions générales d'utilisation", href: routes.terms() },
        ]}
      />

      <div className="space-y-3">
        <FreshnessBadge dateIso="2026-12-28" label="Dernière mise à jour des CGU" />
        <h1 className="fluid-page-title font-extrabold text-ink">
          Conditions générales d&apos;utilisation (CGU)
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Les présentes Conditions Générales d&apos;Utilisation encadrent l&apos;accès et l&apos;usage
          du site <strong>{siteConfig.name}</strong> et de ses outils interactifs gratuits. En
          naviguant sur le site, vous acceptez ces règles simples et transparentes.
        </p>
      </div>

      <LegalPageNav currentPath={routes.terms()} />

      <div className="editorial-card p-6 sm:p-8 space-y-7 text-base text-ink/90 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">1. Objet du service</h2>
          <p>
            <strong>{siteConfig.name}</strong> est un guide éditorial indépendant en français dédié
            à l&apos;analyse du menu Chipotle Mexican Grill aux États-Unis. Le site met gratuitement
            à disposition des visiteurs :
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              Des fiches nutritionnelles et une{" "}
              <Link href={routes.prices()} className="font-semibold text-primary underline underline-offset-4">
                grille indicative des prix US en dollars ($)
              </Link>
              ;
            </li>
            <li>
              Un{" "}
              <Link href={routes.calculator()} className="font-semibold text-primary underline underline-offset-4">
                calculateur interactif de calories et macronutriments
              </Link>{" "}
              fonctionnant localement dans votre navigateur ;
            </li>
            <li>
              Des guides éditoriaux (régimes spéciaux, allergènes,{" "}
              <Link href={routes.secretMenu()} className="font-semibold text-primary underline underline-offset-4">
                menu secret
              </Link>
              , recettes maison) ainsi qu&apos;un moteur de recherche interne.
            </li>
          </ul>
          <p className="font-semibold text-primary">{siteConfig.disclaimer}</p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">2. Accès libre et disponibilité</h2>
          <p>
            L&apos;accès au site et à l&apos;ensemble de ses calculateurs est gratuit et ne
            nécessite aucune création de compte. Nous mettons tout en œuvre pour assurer une
            disponibilité continue du service, mais nous ne pouvons garantir une absence totale
            d&apos;interruption lors d&apos;opérations de maintenance, de mises à jour ou
            d&apos;incidents réseau indépendants de notre volonté.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            3. Portée indicative des prix, macros et astuces
          </h2>
          <p>{siteConfig.priceDisclaimer}</p>
          <p>
            De même, les combinaisons présentées dans le{" "}
            <Link href={routes.secretMenu()} className="font-semibold text-primary underline underline-offset-4">
              guide du menu secret
            </Link>{" "}
            (par exemple le Quesarito ou les portions « moitié-moitié ») reposent sur les usages
            courants constatés en restaurant : chaque établissement et chaque employé reste libre
            d&apos;accepter ou non une demande hors-carte selon l&apos;affluence et la politique
            locale du point de vente.
          </p>
          <p>
            Les valeurs nutritionnelles et indications d&apos;allergènes sont fournies à titre
            strictement informatif et ne constituent ni un avis médical, ni une garantie
            contractuelle d&apos;absence de traces d&apos;allergènes.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            4. Usage loyal et comportements interdits
          </h2>
          <p>En utilisant {siteConfig.name}, vous vous engagez à ne pas :</p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              Perturber le bon fonctionnement du site, contourner les mécanismes de limitation de
              requêtes (<em>rate limiting</em>) ou soumettre des envois automatisés/spam via les
              formulaires de contact ou d&apos;inscription ;
            </li>
            <li>
              Extraire massivement (<em>scraping</em> abusif) les fiches, bases de données
              nutritionnelles ou textes éditoriaux pour les republier à des fins commerciales ;
            </li>
            <li>
              Présenter le contenu de ce site comme une communication officielle de Chipotle
              Mexican Grill.
            </li>
          </ul>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">5. Propriété intellectuelle</h2>
          <p>
            Les textes éditoriaux, la mise en page, le code du calculateur, les tableaux comparatifs
            et les visuels originaux produits pour {siteConfig.name} sont protégés par le droit
            d&apos;auteur. Vous êtes libre de partager un lien vers nos pages ou de copier le résumé
            généré par le calculateur pour votre usage personnel en restaurant. Toute reproduction
            intégrale ou exploitation commerciale sans autorisation préalable écrite est interdite.
          </p>
          <p>
            Les noms commerciaux et marques tiers mentionnés sur le site restent la propriété
            exclusive de leurs détenteurs respectifs.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">6. Limitation de responsabilité</h2>
          <p>
            {siteConfig.name} ne vend aucun produit alimentaire, ne prend aucune commande et
            n&apos;intervient dans aucune transaction avec les restaurants Chipotle ou les
            plateformes de livraison (Uber Eats, DoorDash). En conséquence, notre responsabilité ne
            saurait être engagée en cas d&apos;écart de prix en caisse, d&apos;indisponibilité
            d&apos;un ingrédient, de variation de portion ou de réaction allergique.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            7. Données personnelles, cookies et évolution des CGU
          </h2>
          <p>
            Le traitement de vos données lors de l&apos;utilisation des formulaires est détaillé
            dans notre{" "}
            <Link href={routes.privacy()} className="font-semibold text-primary underline underline-offset-4">
              Politique de confidentialité
            </Link>{" "}
            et notre{" "}
            <Link href={routes.cookies()} className="font-semibold text-primary underline underline-offset-4">
              Politique relative aux cookies
            </Link>
            .
          </p>
          <p>
            Nous pouvons actualiser ces CGU afin de refléter l&apos;ajout de nouvelles
            fonctionnalités ou une évolution réglementaire. La date affichée en haut de page indique
            toujours la dernière version en vigueur. Pour toute question, utilisez la{" "}
            <Link href={routes.contact()} className="font-semibold text-primary underline underline-offset-4">
              page Contact
            </Link>{" "}
            ou écrivez à <span className="font-semibold text-primary">{siteConfig.contactEmail}</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
