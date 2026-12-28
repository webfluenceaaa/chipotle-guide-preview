import Link from "next/link";
import { AlertTriangle, Clock, Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { getStaticPageMeta } from "@/content/registry";
import { buildPageMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LegalPageNav } from "@/components/layout/LegalPageNav";
import { ContactForm } from "@/components/ui/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata() {
  const page = getStaticPageMeta(routes.contact());
  return buildPageMetadata({
    title: page?.seo.title ?? "Contact",
    description: page?.seo.description ?? siteConfig.description,
    path: routes.contact(),
  });
}

export default function ContactPage() {
  const page = getStaticPageMeta(routes.contact());

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <JsonLd
        data={buildWebPageJsonLd({
          type: "ContactPage",
          name: page?.name ?? "Contact",
          description: page?.seo.description ?? siteConfig.description,
          path: routes.contact(),
          updatedAt: page?.updatedAt,
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Accueil", href: routes.home() },
          { label: "Contact", href: routes.contact() },
        ]}
      />

      <div className="space-y-3">
        <h1 className="fluid-page-title font-extrabold text-ink">Contactez la rédaction</h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          Une hausse de prix constatée dans votre ville américaine, une précision nutritionnelle ou
          allergène à apporter, une astuce du menu secret ou une demande liée à vos données ?
          Écrivez directement à l&apos;équipe éditoriale de <strong>{siteConfig.name}</strong>.
        </p>
      </div>

      <LegalPageNav currentPath={routes.contact()} />

      {/* Clear non-affiliation notice for customer service inquiries */}
      <div className="editorial-card border-accent/60 bg-accent-soft/60 p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-[#7D5710] mt-0.5" aria-hidden="true" />
        <div className="text-sm text-ink/90 leading-relaxed space-y-1">
          <p className="font-bold text-ink">
            Attention : nous ne sommes pas le service client officiel de Chipotle.
          </p>
          <p>
            {siteConfig.disclaimer} Pour un remboursement, une erreur de commande, un compte
            Chipotle Rewards ou une réclamation en restaurant, veuillez contacter directement le
            support officiel de Chipotle Mexican Grill via leur application ou site officiel.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <div className="editorial-card p-5 space-y-4">
            <h2 className="text-lg font-extrabold text-ink">Pourquoi nous écrire ?</h2>
            <ul className="space-y-2.5 text-sm text-ink-muted">
              <li className="flex items-start gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Mise à jour de prix US ($) :</strong> précisez la
                  ville/l&apos;État et le produit concerné.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-secondary mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Correction nutritionnelle ou allergène :</strong>{" "}
                  signalez toute évolution d&apos;ingrédient ou de recette.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageSquare className="h-4 w-4 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Questions légales &amp; RGPD :</strong> droits
                  d&apos;accès, de rectification, de suppression ou signalement de contenu.
                </span>
              </li>
            </ul>
          </div>

          <div className="editorial-card p-5 space-y-3 text-sm">
            <h2 className="text-lg font-extrabold text-ink">Coordonnées &amp; délais</h2>
            <p className="flex items-center gap-2 text-ink/90">
              <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="font-semibold text-primary break-all">{siteConfig.contactEmail}</span>
            </p>
            <p className="flex items-start gap-2 text-ink-muted">
              <Clock className="h-4 w-4 shrink-0 text-secondary mt-0.5" aria-hidden="true" />
              <span>Délai de traitement habituel : sous 2 à 5 jours ouvrés.</span>
            </p>
            <p className="text-xs text-ink-muted pt-2 border-t border-border/70">
              Les informations transmises via ce formulaire servent uniquement à répondre à votre
              demande. Voir notre{" "}
              <Link
                href={routes.privacy()}
                className="font-semibold text-primary underline underline-offset-2"
              >
                Politique de confidentialité
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
