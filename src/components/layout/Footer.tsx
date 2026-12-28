import Link from "next/link";
import { Flame } from "lucide-react";
import { siteConfig, withBasePath } from "@/config/site";
import { routes } from "@/config/routes";
import { getPublishedCategories } from "@/content/registry";

export function Footer() {
  const categories = getPublishedCategories();

  return (
    <footer className="bg-footer text-[#EAE3DC] mt-16 border-t border-white/10 cv-auto">
      <div className="site-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo & description */}
          <div className="space-y-4">
            <Link
              href={routes.home()}
              className="inline-flex items-center gap-2.5 font-heading text-lg font-extrabold text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-white">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>Chipotle Guide</span>
            </Link>
            <p className="text-sm text-[#CFC4BA] leading-relaxed">
              Le guide éditorial indépendant en français pour décrypter les prix en dollars ($),
              les calories, les macronutriments et les meilleures astuces du menu Chipotle aux
              États-Unis.
            </p>
          </div>

          {/* Column 2: Outils populaires */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Outils populaires
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerTools.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#CFC4BA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Catégories du menu */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Catégories du menu
            </h2>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={routes.category(cat.slug)}
                    className="text-[#CFC4BA] hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Pages légales */}
          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-accent mb-4">
              Informations & Légal
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#CFC4BA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={withBasePath("/sitemap.xml")}
                  className="text-[#CFC4BA] hover:text-white transition-colors"
                >
                  Plan du site (XML)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory visible legal disclaimer */}
        <div className="mt-12 border-t border-white/15 pt-8 space-y-3 text-center sm:text-left">
          <p className="inline-block rounded-lg border border-accent/40 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white">
            {siteConfig.disclaimer}
          </p>
          <p className="text-xs text-[#B6A99E]">
            {siteConfig.priceDisclaimer} © 2026 {siteConfig.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
