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
  const page = getStaticPageMeta(routes.privacy());
  return buildPageMetadata({
    title: page?.seo.title ?? "Politique de confidentialité",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.privacy(),
  });
}

export default function PrivacyPage() {
  const page = getStaticPageMeta(routes.privacy());

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "WebPage",
          name: page?.name ?? "Politique de confidentialité",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.privacy(),
          updatedAt: page?.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: routes.home() },
          { label: "Politique de confidentialité", href: routes.privacy() },
        ]}
      />

      <div className="space-y-3">
        <FreshnessBadge dateIso="2026-12-28" label="Dernière mise à jour RGPD" />
        <h1 className="fluid-page-title font-extrabold text-ink">
          Politique de confidentialité
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Comment <strong>{siteConfig.name}</strong> limite la collecte de données au strict
          minimum, protège vos échanges via nos formulaires et vous permet d&apos;exercer vos
          droits.
        </p>
      </div>

      <LegalPageNav currentPath={routes.privacy()} />

      <div className="editorial-card p-6 sm:p-8 space-y-7 text-base text-ink/90 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">1. Responsable du traitement</h2>
          <p>
            Le traitement des données éventuellement collectées sur <strong>{siteConfig.name}</strong>{" "}
            ({siteConfig.url}) est assuré par l&apos;équipe éditoriale du site. Pour toute question
            relative à la protection de vos données personnelles, vous pouvez nous contacter à{" "}
            <span className="font-semibold text-primary">{siteConfig.contactEmail}</span> ou via la{" "}
            <Link href={routes.contact()} className="font-semibold text-primary underline underline-offset-4">
              page Contact
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            2. Principe de minimisation : ce que nous NE collectons pas
          </h2>
          <p>
            Le site a été conçu dès l&apos;origine pour respecter votre vie privée par défaut :
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              <strong>Aucun compte utilisateur :</strong> la consultation des prix, fiches
              nutritionnelles, guides et du menu secret ne nécessite ni inscription ni connexion.
            </li>
            <li>
              <strong>Calculateur 100 % local :</strong> vos sélections d&apos;ingrédients,
              objectifs caloriques et allergènes dans le{" "}
              <Link href={routes.calculator()} className="font-semibold text-primary underline underline-offset-4">
                calculateur de calories
              </Link>{" "}
              sont calculés directement dans votre navigateur et ne sont jamais transmis à nos
              serveurs.
            </li>
            <li>
              <strong>Zéro suivi publicitaire et polices auto-hébergées :</strong> nous ne chargeons
              aucun script publicitaire, aucun traceur tiers et nos polices web sont hébergées
              localement sans requête vers Google Fonts.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-ink">
            3. Données collectées volontairement via les formulaires
          </h2>
          <div className="table-scroll rounded-[10px] border border-border">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-surface-warm text-xs font-bold uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-4 py-3 border-b border-border">Service</th>
                  <th className="px-4 py-3 border-b border-border">Données saisies</th>
                  <th className="px-4 py-3 border-b border-border">Finalité &amp; base légale</th>
                  <th className="px-4 py-3 border-b border-border">Conservation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 bg-surface">
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">Formulaire de contact</td>
                  <td className="px-4 py-3 text-ink-muted">Nom/prénom, email, sujet et message</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Répondre à votre demande ou vérifier un signalement de prix/nutrition (intérêt
                    légitime / consentement).
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    Temps de traitement de la demande (max. 12 mois).
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">
                    Guide PDF / Newsletter (optionnel)
                  </td>
                  <td className="px-4 py-3 text-ink-muted">Adresse email</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Envoi du guide PDF demandé et des mises à jour tarifaires (consentement explicite,
                    désinscription en un clic).
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    Jusqu&apos;au retrait du consentement ou 3 ans d&apos;inactivité max.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">Sécurité anti-abus</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Empreinte réseau temporaire en mémoire (rate limiting)
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    Prévention du spam et des abus sur les formulaires (4 à 5 envois max/minute —
                    intérêt légitime de sécurité).
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    Fenêtre glissante de 60 secondes en mémoire vive (non archivée).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-ink-muted">
            Aucune donnée saisie n&apos;est vendue, louée ou cédée à des courtiers en données ni à
            des partenaires publicitaires.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            4. Cookies, traceurs &amp; publicité (Google AdSense)
          </h2>
          <p>
            À ce jour, aucun script publicitaire ni traceur tiers n&apos;est actif sur{" "}
            {siteConfig.name}. Si la régie <strong>Google AdSense</strong> venait à être activée
            ultérieurement après examen et approbation par Google :
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>
              Des prestataires tiers, dont Google, pourraient utiliser des cookies ou identifiants
              publicitaires afin de diffuser des annonces personnalisées ou non personnalisées en
              fonction de vos visites ;
            </li>
            <li>
              Dans l&apos;Espace économique européen (EEE) et au Royaume-Uni, une plateforme de
              gestion du consentement (CMP certifiée Google) serait déployée{" "}
              <strong>avant tout chargement</strong> du script publicitaire afin de recueillir votre
              choix libre (accepter, refuser ou personnaliser) ;
            </li>
            <li>
              Vous pourriez à tout moment désactiver la publicité personnalisée via les paramètres
              des annonces Google (<em>adssettings.google.com</em>) ou via <em>youronlinechoices.eu</em>.
            </li>
          </ul>
          <p>
            Le détail complet de notre politique sans cookies publicitaires actuels est consultable
            sur la page{" "}
            <Link href={routes.cookies()} className="font-semibold text-primary underline underline-offset-4">
              Politique relative aux cookies
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">5. Sécurité technique</h2>
          <p>
            Toutes les saisies de formulaires sont validées côté serveur (contrôle strict des types
            et longueurs), protégées par limitation de requêtes (<em>rate limiting</em>) et servies
            avec des en-têtes HTTP de sécurité renforcés (<code>X-Content-Type-Options</code>,{" "}
            <code>Referrer-Policy</code>, <code>Permissions-Policy</code>,{" "}
            <code>X-Frame-Options</code>).
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">6. Vos droits (RGPD)</h2>
          <p>
            Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
            Informatique et Libertés, vous disposez des droits suivants sur les données vous
            concernant :
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-ink/85">
            <li>Droit d&apos;accès, de rectification et de mise à jour ;</li>
            <li>Droit à l&apos;effacement (« droit à l&apos;oubli ») et à la limitation ;</li>
            <li>Droit d&apos;opposition et droit de retirer votre consentement à tout moment ;</li>
            <li>Droit à la portabilité des données fournies.</li>
          </ul>
          <p>
            Pour exercer l&apos;un de ces droits, écrivez-nous à{" "}
            <span className="font-semibold text-primary">{siteConfig.contactEmail}</span>. Nous nous
            engageons à vous répondre dans un délai maximum d&apos;un mois. Si vous estimez, après
            nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une
            réclamation à l&apos;autorité de contrôle compétente (en France, la{" "}
            <strong>CNIL</strong> — <em>cnil.fr</em>).
          </p>
        </section>
      </div>
    </div>
  );
}
