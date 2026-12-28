"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Menu, X, Flame } from "lucide-react";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";
import { SearchBox } from "@/components/ui/SearchBox";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    if (mobileOpen) {
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-bg/95 backdrop-blur-md">
      <div className="site-container flex min-h-[64px] sm:min-h-[72px] items-center justify-between gap-2 lg:gap-3">
        {/* Logo left */}
        <Link
          href={routes.home()}
          className="inline-flex shrink-0 items-center gap-2 font-heading text-base xl:text-lg font-extrabold tracking-tight text-ink hover:opacity-90 transition-opacity"
          aria-label="Accueil Chipotle Guide"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-primary text-white shadow-sm">
            <Flame className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">
            Chipotle <span className="text-primary">Guide</span>
          </span>
        </Link>

        {/* Centered 4-item navigation on tablet landscape (1024px+), desktop & TV */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0"
        >
          {siteConfig.mainNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2 xl:px-3 py-2 text-[12.5px] xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-surface-warm text-primary"
                    : "text-ink/85 hover:bg-surface-warm hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Tablet/Desktop quick search + high-contrast CTA + Mobile/Tablet burger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <SearchBox
            placeholder="Rechercher…"
            className="hidden xl:block w-40 2xl:w-56"
          />
          <Link
            href={siteConfig.primaryCta.href}
            className="hidden md:inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-[10px] bg-primary px-3 xl:px-4 py-2 text-xs xl:text-[13px] font-bold text-white shadow-sm hover:bg-primary-hover transition-colors whitespace-nowrap"
          >
            <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{siteConfig.primaryCta.label}</span>
          </Link>

          {/* Burger for phones (<768px) and portrait tablets (768px–1023px) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface text-ink lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Portrait Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-surface py-4 shadow-lg lg:hidden max-h-[calc(100dvh-64px)] overflow-y-auto"
        >
          <div className="site-container">
            <SearchBox
              className="mb-4 w-full"
              onNavigate={() => setMobileOpen(false)}
            />
            <nav
              aria-label="Navigation mobile"
              className="grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            >
              {siteConfig.mainNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[46px] items-center rounded-[10px] px-4 py-2.5 text-base font-semibold transition-colors ${
                      active
                        ? "bg-surface-warm text-primary"
                        : "text-ink hover:bg-surface-warm"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={routes.prices()}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center rounded-[10px] px-4 py-2.5 text-base font-semibold text-ink hover:bg-surface-warm transition-colors"
              >
                Grille des Prix US ($)
              </Link>
              <Link
                href={routes.secretMenu()}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center rounded-[10px] px-4 py-2.5 text-base font-semibold text-ink hover:bg-surface-warm transition-colors"
              >
                Guide du Menu Secret
              </Link>
              <Link
                href={siteConfig.primaryCta.href}
                onClick={() => setMobileOpen(false)}
                className="mt-2 sm:col-span-2 flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-primary px-4 py-3 text-base font-bold text-white hover:bg-primary-hover transition-colors"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                {siteConfig.primaryCta.label}
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
