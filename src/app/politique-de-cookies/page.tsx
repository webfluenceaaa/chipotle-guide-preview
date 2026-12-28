import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getStaticPageMeta } from "@/content/registry";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LegalPageNav } from "@/components/layout/LegalPageNav";
import { FreshnessBadge } from "@/components/ui/FreshnessBadge";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.cookies());
  return buildPageMetadata({
    title: page?.seo.title ?? "Politique relative aux cookies",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.cookies(),
  });
}

export default function CookiesPage() {
  const page = getStaticPageMeta(routes.cookies());

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "WebPage",
          name: page?.name ?? "Politique relative aux cookies",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.cookies(),
          updatedAt: page?.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: routes.home() },
          { label: "Politique relative aux cookies", href: routes.cookies() },
        ]}
      />

      <div className="space-y-3">
        <FreshnessBadge dateIso="2026-12-28" label="Dernière vérification traceurs" />
        <h1 className="fluid-page-title font-extrabold text-ink">
          Politique relative aux cookies &amp; traceurs
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          Transparence totale sur ce que <strong>{siteConfig.name}</strong> dépose (et ne dépose
          pas) sur votre appareil lors de votre visite.
        </p>
      </div>

      <LegalPageNav currentPath={routes.cookies()} />

      {/* Clear summary banner */}
      <div className="editorial-card border-secondary/35 bg-[#E7F2EA]/60 p-5 sm:p-6 flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-secondary text-white">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-extrabold text-ink">
            Navigation sans cookies publicitaires ni traceurs tiers
          </h2>
          <p className="text-sm text-ink/85 leading-relaxed">
            À ce jour, {siteConfig.name} ne dépose <strong>aucun cookie publicitaire</strong>,{" "}
            <strong>aucun pixel de réseaux sociaux</strong> et{" "}
            <strong>aucun traceur analytique tiers</strong>. Conformément aux recommandations de la
            CNIL et à la directive ePrivacy, aucun bandeau de consentement intrusif n&apos;est donc
            imposé à l&apos;ouverture du site.
          </p>
        </div>
      </div>

      <div className="editorial-card p-6 sm:p-8 space-y-7 text-base text-ink/90 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">1. Qu&apos;est-ce qu&apos;un cookie ?</h2>
          <p>
            Un cookie est un petit fichier texte enregistré par votre navigateur (ordinateur,
            smartphone, tablette ou Smart TV) lorsqu&apos;un site web souhaite mémoriser une
            préférence, maintenir une session connectée ou mesurer votre activité entre plusieurs
            pages.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-ink">
            2. État réel des cookies et stockages sur {siteConfig.name}
          </h2>
          <div className="table-scroll rounded-[10px] border border-border">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-surface-warm text-xs font-bold uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-4 py-3 border-b border-border">Catégorie</th>
                  <th className="px-4 py-3 border-b border-border">Utilisé sur ce site</th>
                  <th className="px-4 py-3 border-b border-border">Détail technique</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 bg-surface">
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">
                    Cookies strictement nécessaires
                  </td>
                  <td className="px-4 py-3 font-semibold text-secondary">Aucun cookie applicatif</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Le site ne comporte pas d&apos;espace membre ni de panier d&apos;achat. Aucun
                    cookie de session n&apos;est créé par l&apos;application.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">
                    Mesure d&apos;audience &amp; analytics
                  </td>
                  <td className="px-4 py-3 font-semibold text-secondary">Non (0 script tiers)</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Aucun Google Analytics, Tag Manager ou script de suivi comportemental n&apos;est
                    chargé.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">
                    Publicité &amp; réseaux sociaux
                  </td>
                  <td className="px-4 py-3 font-semibold text-secondary">Non</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Aucun cookie publicitaire, retargeting ou widget social tiers susceptible de
                    suivre votre navigation.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">
                    Polices web &amp; cache HTTP
                  </td>
                  <td className="px-4 py-3 font-semibold text-ink">Cache navigateur standard</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Les polices (Inter, Plus Jakarta Sans) et images WebP sont auto-hébergées et
                    mises en cache localement par votre navigateur pour accélérer le chargement, sans
                    appel externe à Google Fonts.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-ink">
                    Calculateur de calories &amp; recherche
                  </td>
                  <td className="px-4 py-3 font-semibold text-ink">Mémoire vive uniquement</td>
                  <td className="px-4 py-3 text-ink-muted">
                    Vos sélections dans le calculateur et le cache rapide de recherche restent en
                    mémoire temporaire le temps de votre visite et disparaissent à la fermeture de
                    l&apos;onglet (aucun écrit dans <code>localStorage</code>).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            3. Pourquoi n&apos;y a-t-il pas de bandeau de consentement ?
          </h2>
          <p>
            Un bandeau de consentement (« Accepter / Refuser les cookies ») est requis par la
            réglementation européenne (RGPD / directive ePrivacy) uniquement lorsqu&apos;un site
            dépose des cookies non essentiels (publicité, personnalisation, analytics soumis à
            consentement). En l&apos;absence totale de tels traceurs, nous préférons vous offrir une
            lecture immédiate et fluide plutôt qu&apos;une fenêtre pop-up inutile.
          </p>
          <p>
            <strong>Notre engagement (notamment en cas d&apos;intégration future de Google AdSense) :</strong>{" "}
            si nous activions à l&apos;avenir la diffusion d&apos;annonces via Google AdSense (après
            approbation de Google) ou un outil de mesure d&apos;audience soumis à consentement, une
            interface de gestion du consentement conforme (CMP certifiée Google pour l&apos;EEE et le
            Royaume-Uni : « Accepter », « Refuser », « Personnaliser ») serait impérativement
            activée avant tout chargement de script publicitaire ou dépôt de cookie, et cette page
            serait immédiatement actualisée avec la liste des partenaires.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">
            4. Gérer les cookies depuis votre navigateur
          </h2>
          <p>
            Vous conservez à tout moment la maîtrise des cookies et du cache via les paramètres de
            votre navigateur (Chrome, Safari, Firefox, Edge ou navigateur Smart TV), notamment pour
            bloquer les cookies tiers par défaut ou effacer l&apos;historique et le cache HTTP.
            Bloquer l&apos;ensemble des cookies n&apos;affecte aucune fonctionnalité de{" "}
            {siteConfig.name}.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-xl font-extrabold text-ink">5. Questions et contact</h2>
          <p>
            Pour en savoir plus sur la gestion des formulaires et vos droits RGPD, consultez notre{" "}
            <Link href={routes.privacy()} className="font-semibold text-primary underline underline-offset-4">
              Politique de confidentialité
            </Link>{" "}
            ou écrivez-nous à{" "}
            <span className="font-semibold text-primary">{siteConfig.contactEmail}</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
