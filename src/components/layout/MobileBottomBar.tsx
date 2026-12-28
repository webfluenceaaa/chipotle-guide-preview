"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, DollarSign } from "lucide-react";
import { routes } from "@/config/routes";

/**
 * Sticky bottom quick-access bar on phones (< 768px) with 44px+ touch targets,
 * safe-area bottom inset for notched/gesture phones, and compact 320px support.
 */
export function MobileBottomBar() {
  const pathname = usePathname();
  const isCalc = pathname === routes.calculator();

  return (
    <div
      role="region"
      aria-label="Accès rapide mobile"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-4px_20px_-6px_rgba(43,27,23,0.12)] md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          href={routes.prices()}
          className="flex min-h-[44px] flex-1 min-w-0 items-center justify-center gap-1 rounded-[10px] border border-border bg-surface-warm px-2.5 py-2 text-[11px] sm:text-xs font-bold text-ink hover:bg-border/60 transition-colors"
        >
          <DollarSign className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
          <span className="truncate">Prix US ($)</span>
        </Link>
        <Link
          href={routes.calculator()}
          className={`flex min-h-[44px] flex-[1.5] min-w-0 items-center justify-center gap-1.5 rounded-[10px] px-2.5 py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm transition-colors ${
            isCalc ? "bg-secondary hover:bg-secondary-hover" : "bg-primary hover:bg-primary-hover"
          }`}
        >
          <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Calculateur</span>
        </Link>
      </div>
    </div>
  );
}
