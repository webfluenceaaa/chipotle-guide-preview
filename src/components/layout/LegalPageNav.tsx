import Link from "next/link";
import { routes } from "@/config/routes";

const LEGAL_LINKS = [
  { label: "À propos & Méthodologie", href: routes.about() },
  { label: "Mentions légales & Avertissements", href: routes.legal() },
  { label: "Conditions générales d'utilisation", href: routes.terms() },
  { label: "Politique de confidentialité", href: routes.privacy() },
  { label: "Politique relative aux cookies", href: routes.cookies() },
  { label: "Contact", href: routes.contact() },
] as const;

export function LegalPageNav({ currentPath }: { currentPath: string }) {
  return (
    <nav
      aria-label="Pages informatives et légales"
      className="editorial-card p-4 sm:p-5 bg-surface-warm/50"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-3">
        Informations &amp; cadres légaux
      </p>
      <ul className="flex flex-wrap gap-2">
        {LEGAL_LINKS.map((item) => {
          const isCurrent = item.href === currentPath;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`inline-flex min-h-[38px] items-center rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isCurrent
                    ? "bg-primary text-white shadow-sm"
                    : "border border-border bg-surface text-ink hover:border-primary/40 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
