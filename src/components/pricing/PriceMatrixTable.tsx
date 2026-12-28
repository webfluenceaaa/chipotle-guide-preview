"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpDown, Search, ChevronRight } from "lucide-react";
import type { ProductItem, DietaryTag } from "@/content/schemas";
import { routes } from "@/config/routes";
import { formatUsd, GROUP_LABELS, DIETARY_LABELS } from "@/lib/format";
import { DietaryBadge } from "@/components/ui/DietaryBadge";
import { ProductImage } from "@/components/ui/ProductImage";

type SortKey = "price" | "calories" | "protein" | "carbs" | "name";

const FILTER_DIETS: DietaryTag[] = [
  "vegan",
  "vegetarien",
  "sans-gluten",
  "keto",
  "riche-en-proteines",
  "faible-calorie",
];

export function PriceMatrixTable({ products }: { products: ProductItem[] }) {
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [dietFilter, setDietFilter] = useState<DietaryTag | "all">("all");
  const [sortBy, setSortBy] = useState<SortKey>("price");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  function handleSort(nextKey: SortKey) {
    if (sortBy === nextKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(nextKey);
      setSortDir(nextKey === "name" ? "asc" : "desc");
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products
      .filter((p) => {
        if (groupFilter !== "all" && p.group !== groupFilter) return false;
        if (dietFilter !== "all" && !p.dietaryTags.includes(dietFilter)) return false;
        if (
          q &&
          !`${p.name} ${p.englishName} ${p.group}`.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortBy === "price") cmp = a.priceUsd - b.priceUsd;
        else if (sortBy === "calories") cmp = a.nutrition.calories - b.nutrition.calories;
        else if (sortBy === "protein") cmp = a.nutrition.proteinG - b.nutrition.proteinG;
        else if (sortBy === "carbs") cmp = a.nutrition.carbsG - b.nutrition.carbsG;
        else cmp = a.name.localeCompare(b.name, "fr");
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [products, search, groupFilter, dietFilter, sortBy, sortDir]);

  return (
    <section aria-labelledby="price-table-heading" className="space-y-5">
      <h2 id="price-table-heading" className="sr-only">
        Tableau comparatif filtrable des prix et calories Chipotle
      </h2>
      {/* Controls bar */}
      <div className="editorial-card p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <label htmlFor="price-search" className="sr-only">
              Filtrer par nom d&apos;ingrédient
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="price-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrer (chicken, guacamole, riz…)"
              className="min-h-[44px] w-full rounded-[10px] border border-border bg-bg pl-9 pr-3 text-sm text-ink focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="price-group" className="sr-only">
              Filtrer par famille
            </label>
            <select
              id="price-group"
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value)}
              className="min-h-[44px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="all">Toutes les familles</option>
              {Object.entries(GROUP_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="price-diet" className="sr-only">
              Filtrer par régime alimentaire
            </label>
            <select
              id="price-diet"
              value={dietFilter}
              onChange={(e) => setDietFilter(e.target.value as DietaryTag | "all")}
              className="min-h-[44px] w-full rounded-[10px] border border-border bg-bg px-3 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="all">Tous les régimes</option>
              {FILTER_DIETS.map((tag) => (
                <option key={tag} value={tag}>
                  {DIETARY_LABELS[tag]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span>
            <strong className="font-bold text-ink">{filtered.length}</strong> élément
            {filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <span>Trier par :</span>
            {(
              [
                ["price", "Prix ($)"],
                ["calories", "Calories"],
                ["protein", "Protéines"],
              ] as [SortKey, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => handleSort(k)}
                className={`inline-flex min-h-[32px] items-center gap-1 rounded-full border px-3 py-1 font-semibold cursor-pointer ${
                  sortBy === k
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-ink hover:bg-surface-warm"
                }`}
              >
                <span>{label}</span>
                <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block editorial-card overflow-hidden">
        <div className="table-scroll">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-warm/70">
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink">
                  <button type="button" onClick={() => handleSort("name")} className="inline-flex items-center gap-1 cursor-pointer">
                    Élément <ArrowUpDown className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink">
                  Famille
                </th>
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink text-right">
                  <button type="button" onClick={() => handleSort("price")} className="inline-flex items-center gap-1 cursor-pointer">
                    Prix US ($) <ArrowUpDown className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink text-right">
                  <button type="button" onClick={() => handleSort("calories")} className="inline-flex items-center gap-1 cursor-pointer">
                    Calories <ArrowUpDown className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink text-right">
                  <button type="button" onClick={() => handleSort("protein")} className="inline-flex items-center gap-1 cursor-pointer">
                    Protéines <ArrowUpDown className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink text-right">
                  <button type="button" onClick={() => handleSort("carbs")} className="inline-flex items-center gap-1 cursor-pointer">
                    Glucides <ArrowUpDown className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-ink">
                  Régimes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-surface-warm/40 transition-colors">
                  <td className="px-4 py-3">
                    <Link
                      href={routes.product(item.slug)}
                      className="flex items-center gap-3 group"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[8px] border border-border bg-surface-warm">
                        <ProductImage
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="font-semibold text-ink group-hover:text-primary transition-colors block">
                          {item.name}
                        </span>
                        <span className="text-xs text-ink-muted block">
                          {item.nutrition.servingSize}
                        </span>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-ink-muted">
                    {GROUP_LABELS[item.group]}
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold">
                    <span className={item.includedInEntree ? "text-secondary" : "text-primary"}>
                      {item.includedInEntree ? "Inclus" : formatUsd(item.priceUsd)}
                    </span>
                    {item.extraPriceUsd && (
                      <span className="block text-[11px] font-normal text-ink-muted">
                        Double : +{formatUsd(item.extraPriceUsd)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-ink">
                    {item.nutrition.calories} kcal
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-secondary">
                    {item.nutrition.proteinG} g
                  </td>
                  <td className="px-4 py-3.5 text-right text-ink-muted">
                    {item.nutrition.carbsG} g
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {item.dietaryTags.slice(0, 2).map((tag) => (
                        <DietaryBadge key={tag} tag={tag} compact />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={routes.product(item.slug)}
            className="editorial-card p-4 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] border border-border bg-surface-warm">
                  <ProductImage
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                    {GROUP_LABELS[item.group]}
                  </p>
                  <h3 className="text-base font-bold text-ink truncate">{item.name}</h3>
                </div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${
                  item.includedInEntree
                    ? "bg-[#E7F2EA] text-[#2E5E3E]"
                    : "bg-[#FCEAE9] text-primary"
                }`}
              >
                {item.includedInEntree ? "Inclus" : formatUsd(item.priceUsd)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-lg bg-surface-warm/70 p-2.5 text-center text-xs">
              <div>
                <span className="block text-ink-muted">Calories</span>
                <strong className="text-ink">{item.nutrition.calories}</strong>
              </div>
              <div>
                <span className="block text-ink-muted">Protéines</span>
                <strong className="text-secondary">{item.nutrition.proteinG} g</strong>
              </div>
              <div>
                <span className="block text-ink-muted">Glucides</span>
                <strong className="text-ink">{item.nutrition.carbsG} g</strong>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {item.dietaryTags.slice(0, 2).map((tag) => (
                  <DietaryBadge key={tag} tag={tag} compact />
                ))}
              </div>
              <ChevronRight className="h-4 w-4 text-ink-muted shrink-0" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
