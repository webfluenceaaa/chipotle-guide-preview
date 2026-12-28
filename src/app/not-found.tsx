import Link from "next/link";
import type { Metadata } from "next";
import { Calculator, ArrowLeft, BookOpen } from "lucide-react";
import { routes } from "@/config/routes";

export const metadata: Metadata = {
  title: "Page introuvable (404)",
  description: "La page demandée n'existe pas ou a été déplacée sur Chipotle Guide.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Erreur 404</p>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-ink mb-4">
        Oups, cet ingrédient n&apos;est plus au menu.
      </h1>
      <p className="text-base sm:text-lg text-ink-muted mb-10 max-w-xl mx-auto">
        La page que vous recherchez n&apos;existe pas ou a été déplacée vers une nouvelle adresse.
        Utilisez les raccourcis ci-dessous pour reprendre votre visite.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href={routes.home()}
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
        <Link
          href={routes.calculator()}
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-surface-warm transition-colors"
        >
          <Calculator className="h-4 w-4 text-primary" aria-hidden="true" />
          Calculateur de Calories
        </Link>
        <Link
          href={routes.prices()}
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-6 py-3 text-sm font-semibold text-ink hover:bg-surface-warm transition-colors"
        >
          <BookOpen className="h-4 w-4 text-secondary" aria-hidden="true" />
          Grille des Prix US
        </Link>
      </div>
    </section>
  );
}
