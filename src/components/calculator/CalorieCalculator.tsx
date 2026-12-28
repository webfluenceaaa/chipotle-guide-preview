"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  RotateCcw,
  Copy,
  Check,
  AlertTriangle,
  Leaf,
  WheatOff,
  Flame,
  Dumbbell,
  Sparkles,
} from "lucide-react";
import type { ProductItem, Allergen } from "@/content/schemas";
import { routes } from "@/config/routes";
import { formatUsdAlways, ALLERGEN_LABELS } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";

type PortionMode = "none" | "light" | "normal" | "extra";

interface PresetConfig {
  id: string;
  label: string;
  baseSlug: string;
  proteinSlug: string | null;
  doubleProtein: boolean;
  riceSlug: string | null;
  ricePortion: PortionMode;
  beansSlug: string | null;
  beansPortion: PortionMode;
  extraSlugs: string[];
}

const PRESETS: PresetConfig[] = [
  {
    id: "classic",
    label: "Bowl Classique",
    baseSlug: "burrito-bowl",
    proteinSlug: "poulet-grille-chicken",
    doubleProtein: false,
    riceSlug: "riz-blanc-citron-coriandre",
    ricePortion: "normal",
    beansSlug: "haricots-noirs",
    beansPortion: "normal",
    extraSlugs: ["fresh-tomato-salsa", "fromage-monterey-jack", "laitue-romaine"],
  },
  {
    id: "bulk",
    label: "Prise de masse",
    baseSlug: "burrito-bowl",
    proteinSlug: "poulet-grille-chicken",
    doubleProtein: true,
    riceSlug: "riz-blanc-citron-coriandre",
    ricePortion: "extra",
    beansSlug: "haricots-noirs",
    beansPortion: "normal",
    extraSlugs: [
      "fajita-veggies",
      "fresh-tomato-salsa",
      "tomatillo-green-chili-salsa",
      "fromage-monterey-jack",
    ],
  },
  {
    id: "cut",
    label: "Sèche (< 500 kcal)",
    baseSlug: "lifestyle-bowl",
    proteinSlug: "poulet-grille-chicken",
    doubleProtein: false,
    riceSlug: null,
    ricePortion: "none",
    beansSlug: "haricots-noirs",
    beansPortion: "normal",
    extraSlugs: [
      "fajita-veggies",
      "fresh-tomato-salsa",
      "tomatillo-green-chili-salsa",
      "laitue-romaine",
    ],
  },
  {
    id: "keto",
    label: "Keto Low-Carb",
    baseSlug: "lifestyle-bowl",
    proteinSlug: "steak-grille",
    doubleProtein: false,
    riceSlug: null,
    ricePortion: "none",
    beansSlug: null,
    beansPortion: "none",
    extraSlugs: [
      "fajita-veggies",
      "fresh-tomato-salsa",
      "fromage-monterey-jack",
      "creme-aigre",
      "guacamole",
    ],
  },
  {
    id: "vegan",
    label: "100 % Vegan",
    baseSlug: "burrito-bowl",
    proteinSlug: "sofritas-tofu-braise",
    doubleProtein: false,
    riceSlug: "riz-brun-citron-coriandre",
    ricePortion: "normal",
    beansSlug: "haricots-noirs",
    beansPortion: "normal",
    extraSlugs: [
      "fajita-veggies",
      "roasted-chili-corn-salsa",
      "fresh-tomato-salsa",
      "guacamole",
      "laitue-romaine",
    ],
  },
];

const PORTION_FACTOR: Record<PortionMode, number> = {
  none: 0,
  light: 0.5,
  normal: 1,
  extra: 1.5,
};

function GaugeBar({
  label,
  value,
  unit,
  goal,
  colorClass,
}: {
  label: string;
  value: number;
  unit: string;
  goal: number;
  colorClass: string;
}) {
  const pct = Math.min(100, Math.round((value / Math.max(goal, 1)) * 100));
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between text-xs">
        <span className="font-semibold text-ink">{label}</span>
        <span className="text-ink-muted">
          <strong className="font-bold text-ink">{Math.round(value)}</strong> {unit}
          <span className="ml-1 opacity-75">({pct} %)</span>
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-warm">
        <div
          className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function CalorieCalculator({ products }: { products: ProductItem[] }) {
  const productBySlug = useMemo(() => {
    const map = new Map<string, ProductItem>();
    for (const p of products) map.set(p.slug, p);
    return map;
  }, [products]);

  const bases = useMemo(() => products.filter((p) => p.group === "base"), [products]);
  const proteins = useMemo(() => products.filter((p) => p.group === "protein"), [products]);
  const rices = useMemo(() => products.filter((p) => p.group === "rice"), [products]);
  const beans = useMemo(() => products.filter((p) => p.group === "beans"), [products]);
  const salsas = useMemo(() => products.filter((p) => p.group === "salsa"), [products]);
  const toppings = useMemo(() => products.filter((p) => p.group === "topping"), [products]);
  const sides = useMemo(
    () => products.filter((p) => p.group === "side" || p.group === "drink"),
    [products]
  );

  const [activePreset, setActivePreset] = useState<string>("classic");
  const [baseSlug, setBaseSlug] = useState("burrito-bowl");
  const [proteinSlug, setProteinSlug] = useState<string | null>("poulet-grille-chicken");
  const [doubleProtein, setDoubleProtein] = useState(false);
  const [riceSlug, setRiceSlug] = useState<string | null>("riz-blanc-citron-coriandre");
  const [ricePortion, setRicePortion] = useState<PortionMode>("normal");
  const [beansSlug, setBeansSlug] = useState<string | null>("haricots-noirs");
  const [beansPortion, setBeansPortion] = useState<PortionMode>("normal");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([
    "fresh-tomato-salsa",
    "fromage-monterey-jack",
    "laitue-romaine",
  ]);
  const [copied, setCopied] = useState(false);

  function applyPreset(preset: PresetConfig) {
    setActivePreset(preset.id);
    setBaseSlug(preset.baseSlug);
    setProteinSlug(preset.proteinSlug);
    setDoubleProtein(preset.doubleProtein);
    setRiceSlug(preset.riceSlug);
    setRicePortion(preset.ricePortion);
    setBeansSlug(preset.beansSlug);
    setBeansPortion(preset.beansPortion);
    setSelectedExtras(preset.extraSlugs);
  }

  function resetAll() {
    setActivePreset("");
    setBaseSlug("burrito-bowl");
    setProteinSlug(null);
    setDoubleProtein(false);
    setRiceSlug(null);
    setRicePortion("none");
    setBeansSlug(null);
    setBeansPortion("none");
    setSelectedExtras([]);
  }

  function toggleExtra(slug: string) {
    setActivePreset("");
    setSelectedExtras((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  const summary = useMemo(() => {
    let calories = 0;
    let proteinG = 0;
    let carbsG = 0;
    let fatG = 0;
    let fiberG = 0;
    let sodiumMg = 0;
    let priceUsd = 0;
    const allergens = new Set<Allergen>();
    const selectedItems: { item: ProductItem; factor: number }[] = [];

    const addItem = (item: ProductItem | undefined, factor = 1) => {
      if (!item || factor <= 0) return;
      calories += item.nutrition.calories * factor;
      proteinG += item.nutrition.proteinG * factor;
      carbsG += item.nutrition.carbsG * factor;
      fatG += item.nutrition.fatG * factor;
      fiberG += item.nutrition.fiberG * factor;
      sodiumMg += item.nutrition.sodiumMg * factor;
      item.allergens.forEach((a) => allergens.add(a));
      selectedItems.push({ item, factor });
    };

    const baseItem = productBySlug.get(baseSlug);
    addItem(baseItem, 1);

    const isVeggieEntree = !proteinSlug;
    if (proteinSlug) {
      const pItem = productBySlug.get(proteinSlug);
      if (pItem) {
        addItem(pItem, doubleProtein ? 2 : 1);
        priceUsd += pItem.priceUsd;
        if (doubleProtein && pItem.extraPriceUsd) {
          priceUsd += pItem.extraPriceUsd;
        }
      }
    } else {
      // Standard veggie entree baseline matches Chicken/Sofritas price in the US.
      priceUsd += 9.85;
    }

    if (riceSlug && ricePortion !== "none") {
      addItem(productBySlug.get(riceSlug), PORTION_FACTOR[ricePortion]);
    }
    if (beansSlug && beansPortion !== "none") {
      addItem(productBySlug.get(beansSlug), PORTION_FACTOR[beansPortion]);
    }

    for (const slug of selectedExtras) {
      const ex = productBySlug.get(slug);
      if (!ex) continue;
      addItem(ex, 1);
      // Guacamole is FREE on a veggie entree (no meat/sofritas).
      if (slug === "guacamole" && isVeggieEntree) {
        continue;
      }
      if (!ex.includedInEntree) {
        priceUsd += ex.priceUsd;
      }
    }

    const netCarbsG = Math.max(0, carbsG - fiberG);
    const isVegan =
      selectedItems.length > 0 &&
      selectedItems.every((s) => s.item.dietaryTags.includes("vegan"));
    const isVegetarian =
      selectedItems.length > 0 &&
      selectedItems.every((s) => s.item.dietaryTags.includes("vegetarien"));
    const isGlutenFree = !allergens.has("gluten");
    const isKeto = netCarbsG <= 15 && calories > 0;

    return {
      calories,
      proteinG,
      carbsG,
      netCarbsG,
      fatG,
      fiberG,
      sodiumMg,
      priceUsd,
      allergens: Array.from(allergens),
      isVegan,
      isVegetarian,
      isGlutenFree,
      isKeto,
      isVeggieEntree,
      selectedItems,
    };
  }, [
    productBySlug,
    baseSlug,
    proteinSlug,
    doubleProtein,
    riceSlug,
    ricePortion,
    beansSlug,
    beansPortion,
    selectedExtras,
  ]);

  async function copyOrderScript() {
    const parts: string[] = [];
    const baseItem = productBySlug.get(baseSlug);
    if (baseItem) parts.push(baseItem.englishName);

    if (proteinSlug) {
      const p = productBySlug.get(proteinSlug);
      if (p) parts.push(doubleProtein ? `double ${p.englishName}` : p.englishName);
    } else {
      parts.push("Veggie (free guac)");
    }

    if (riceSlug && ricePortion !== "none") {
      const r = productBySlug.get(riceSlug);
      if (r) parts.push(`${ricePortion === "normal" ? "" : `${ricePortion} `}${r.englishName}`);
    }
    if (beansSlug && beansPortion !== "none") {
      const b = productBySlug.get(beansSlug);
      if (b) parts.push(`${beansPortion === "normal" ? "" : `${beansPortion} `}${b.englishName}`);
    }
    for (const s of selectedExtras) {
      const item = productBySlug.get(s);
      if (item) parts.push(item.englishName);
    }

    const text = `Ma commande Chipotle (${Math.round(summary.calories)} kcal | ${Math.round(
      summary.proteinG
    )} g protéines | ~${formatUsdAlways(summary.priceUsd)} HT) : ${parts.join(", ")}.`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const calorieBadge =
    summary.calories === 0
      ? "Sélectionnez vos ingrédients"
      : summary.calories <= 500
      ? "Léger (< 500 kcal)"
      : summary.calories <= 850
      ? "Équilibré"
      : "Copieux / Prise de masse";

  return (
    <div className="space-y-8">
      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink-muted">
          Modèles rapides :
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              activePreset === preset.id
                ? "border-primary bg-primary text-white shadow-sm"
                : "border-border bg-surface text-ink hover:bg-surface-warm"
            }`}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={resetAll}
          className="ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink-muted hover:text-ink hover:bg-surface-warm transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Réinitialiser
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Builder Steps */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {/* 1. Base */}
          <fieldset className="editorial-card p-5 sm:p-6">
            <legend className="font-heading text-lg font-extrabold text-ink px-1">
              1. Choisissez votre base
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {bases.map((base) => {
                const active = baseSlug === base.slug;
                return (
                  <button
                    key={base.slug}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setBaseSlug(base.slug);
                    }}
                    className={`flex items-center sm:flex-col sm:items-start gap-3 rounded-[10px] border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? "border-primary bg-[#FCEAE9]/60 ring-1 ring-primary"
                        : "border-border bg-bg hover:bg-surface-warm/70"
                    }`}
                  >
                    <div className="relative h-14 w-14 sm:h-auto sm:w-full sm:aspect-square shrink-0 overflow-hidden rounded-[8px] border border-border/70 bg-surface-warm">
                      <ProductImage
                        src={base.image}
                        alt={base.imageAlt}
                        fill
                        sizes="(max-width: 640px) 56px, 220px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-ink block">{base.name}</span>
                      <span className="text-xs text-ink-muted block">
                        {base.nutrition.calories} kcal · {base.nutrition.carbsG} g glucides
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Protein */}
          <fieldset className="editorial-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <legend className="font-heading text-lg font-extrabold text-ink px-1">
                2. Choisissez votre protéine
              </legend>
              <label className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-border bg-surface-warm px-3.5 py-1.5 text-xs font-bold text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={doubleProtein}
                  disabled={!proteinSlug}
                  onChange={(e) => {
                    setActivePreset("");
                    setDoubleProtein(e.target.checked);
                  }}
                  className="h-4 w-4 accent-primary"
                />
                <span>Double portion (2×)</span>
              </label>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setActivePreset("");
                  setProteinSlug(null);
                  setDoubleProtein(false);
                }}
                className={`flex min-h-[76px] items-center gap-3 rounded-[10px] border p-3 text-left transition-all cursor-pointer ${
                  proteinSlug === null
                    ? "border-secondary bg-[#E7F2EA]/70 ring-1 ring-secondary"
                    : "border-border bg-bg hover:bg-surface-warm/70"
                }`}
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[8px] border border-border/70 bg-surface-warm">
                  <ProductImage
                    src="/images/products/guacamole.webp"
                    alt="Option Veggie avec guacamole frais gratuit inclus"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-bold text-ink block">
                    Veggie (Guacamole gratuit inclus)
                  </span>
                  <span className="text-xs text-secondary font-semibold block">
                    9,85 $ moy. · Économisez 2,95 $ sur le guac
                  </span>
                </div>
              </button>
              {proteins.map((prot) => {
                const active = proteinSlug === prot.slug;
                return (
                  <button
                    key={prot.slug}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setProteinSlug(prot.slug);
                    }}
                    className={`flex min-h-[76px] items-center gap-3 rounded-[10px] border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? "border-primary bg-[#FCEAE9]/60 ring-1 ring-primary"
                        : "border-border bg-bg hover:bg-surface-warm/70"
                    }`}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[8px] border border-border/70 bg-surface-warm">
                      <ProductImage
                        src={prot.image}
                        alt={prot.imageAlt}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-bold text-ink truncate">{prot.name}</span>
                        <span className="shrink-0 text-xs font-bold text-primary">
                          {formatUsdAlways(prot.priceUsd)}
                        </span>
                      </div>
                      <span className="text-xs text-ink-muted block">
                        {prot.nutrition.calories} kcal · {prot.nutrition.proteinG} g prot ·{" "}
                        {prot.nutrition.carbsG} g gluc
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Rice & Beans with Portion Selector */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <fieldset className="editorial-card p-5 space-y-3">
              <legend className="font-heading text-base font-extrabold text-ink px-1">
                3. Riz (inclus)
              </legend>
              <div className="flex flex-wrap gap-2">
                {rices.map((r) => (
                  <button
                    key={r.slug}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setRiceSlug(r.slug);
                      if (ricePortion === "none") setRicePortion("normal");
                    }}
                    className={`flex min-h-[52px] flex-1 items-center gap-2 rounded-[10px] border p-2 text-xs font-bold cursor-pointer ${
                      riceSlug === r.slug && ricePortion !== "none"
                        ? "border-primary bg-[#FCEAE9]/60 text-ink"
                        : "border-border bg-bg text-ink-muted hover:text-ink"
                    }`}
                  >
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[6px] border border-border/70 bg-surface-warm">
                      <ProductImage
                        src={r.image}
                        alt={r.imageAlt}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                    <span className="truncate">{r.name.replace(" citron-coriandre", "")}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {(["none", "light", "normal", "extra"] as PortionMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setRicePortion(mode);
                      if (mode !== "none" && !riceSlug && rices[0]) setRiceSlug(rices[0].slug);
                    }}
                    className={`min-h-[36px] rounded-lg border text-[11px] font-semibold cursor-pointer ${
                      ricePortion === mode
                        ? "border-ink bg-ink text-white"
                        : "border-border bg-surface text-ink-muted"
                    }`}
                  >
                    {mode === "none"
                      ? "Sans"
                      : mode === "light"
                      ? "½"
                      : mode === "normal"
                      ? "Normal"
                      : "Extra"}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="editorial-card p-5 space-y-3">
              <legend className="font-heading text-base font-extrabold text-ink px-1">
                4. Haricots (inclus)
              </legend>
              <div className="flex flex-wrap gap-2">
                {beans.map((b) => (
                  <button
                    key={b.slug}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setBeansSlug(b.slug);
                      if (beansPortion === "none") setBeansPortion("normal");
                    }}
                    className={`flex min-h-[52px] flex-1 items-center gap-2 rounded-[10px] border p-2 text-xs font-bold cursor-pointer ${
                      beansSlug === b.slug && beansPortion !== "none"
                        ? "border-primary bg-[#FCEAE9]/60 text-ink"
                        : "border-border bg-bg text-ink-muted hover:text-ink"
                    }`}
                  >
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[6px] border border-border/70 bg-surface-warm">
                      <ProductImage
                        src={b.image}
                        alt={b.imageAlt}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                    <span className="truncate">{b.name}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {(["none", "light", "normal", "extra"] as PortionMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setActivePreset("");
                      setBeansPortion(mode);
                      if (mode !== "none" && !beansSlug && beans[0]) setBeansSlug(beans[0].slug);
                    }}
                    className={`min-h-[36px] rounded-lg border text-[11px] font-semibold cursor-pointer ${
                      beansPortion === mode
                        ? "border-ink bg-ink text-white"
                        : "border-border bg-surface text-ink-muted"
                    }`}
                  >
                    {mode === "none"
                      ? "Sans"
                      : mode === "light"
                      ? "½"
                      : mode === "normal"
                      ? "Normal"
                      : "Extra"}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          {/* 5. Toppings & Salsas */}
          <fieldset className="editorial-card p-5 sm:p-6 space-y-4">
            <legend className="font-heading text-lg font-extrabold text-ink px-1">
              5. Garnitures & Salsas
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {[...toppings, ...salsas].map((item) => {
                const checked = selectedExtras.includes(item.slug);
                const isFreeGuac = item.slug === "guacamole" && summary.isVeggieEntree;
                return (
                  <label
                    key={item.slug}
                    className={`flex min-h-[60px] items-center justify-between gap-2.5 rounded-[10px] border p-2.5 transition-all cursor-pointer ${
                      checked
                        ? "border-primary bg-[#FCEAE9]/50"
                        : "border-border bg-bg hover:bg-surface-warm/70"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleExtra(item.slug)}
                        className="h-4 w-4 accent-primary shrink-0"
                      />
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[7px] border border-border/70 bg-surface-warm">
                        <ProductImage
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{item.name}</p>
                        <p className="text-[11px] text-ink-muted">
                          {item.nutrition.calories} kcal · {item.nutrition.proteinG} g prot
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-bold ${
                        isFreeGuac || item.includedInEntree ? "text-secondary" : "text-primary"
                      }`}
                    >
                      {isFreeGuac
                        ? "Gratuit"
                        : item.includedInEntree
                        ? "Inclus"
                        : `+${formatUsdAlways(item.priceUsd)}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 6. Sides & Drinks */}
          <fieldset className="editorial-card p-5 sm:p-6 space-y-4">
            <legend className="font-heading text-lg font-extrabold text-ink px-1">
              6. Accompagnements & Boissons (optionnel)
            </legend>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {sides.map((item) => {
                const checked = selectedExtras.includes(item.slug);
                return (
                  <label
                    key={item.slug}
                    className={`flex min-h-[60px] items-center justify-between gap-2.5 rounded-[10px] border p-2.5 transition-all cursor-pointer ${
                      checked
                        ? "border-primary bg-[#FCEAE9]/50"
                        : "border-border bg-bg hover:bg-surface-warm/70"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleExtra(item.slug)}
                        className="h-4 w-4 accent-primary shrink-0"
                      />
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[7px] border border-border/70 bg-surface-warm">
                        <ProductImage
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{item.name}</p>
                        <p className="text-[11px] text-ink-muted">
                          {item.nutrition.calories} kcal · {item.nutrition.carbsG} g gluc
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-primary">
                      +{formatUsdAlways(item.priceUsd)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Right: Sticky Live Nutrition & Price Panel */}
        <aside
          aria-label="Résultat nutritionnel en direct"
          className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24"
        >
          <div className="editorial-card p-5 sm:p-6 space-y-6 border-2 border-border">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Total estimé
                </p>
                <p className="font-heading text-3xl sm:text-4xl font-extrabold text-ink mt-0.5">
                  {Math.round(summary.calories)}{" "}
                  <span className="text-base font-bold text-ink-muted">kcal</span>
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-bold text-[#7D5710]">
                  <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {calorieBadge}
                </span>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Prix US HT
                </p>
                <p className="font-heading text-2xl font-extrabold text-primary mt-0.5">
                  {formatUsdAlways(summary.priceUsd)}
                </p>
                <p className="text-[11px] text-ink-muted">Moyenne hors taxes</p>
              </div>
            </div>

            {/* Dynamic Macro Gauges */}
            <div className="space-y-3.5">
              <GaugeBar
                label="Calories (base 2 000 kcal)"
                value={summary.calories}
                unit="kcal"
                goal={2000}
                colorClass={summary.calories > 900 ? "bg-primary" : "bg-accent"}
              />
              <GaugeBar
                label="Protéines"
                value={summary.proteinG}
                unit="g"
                goal={60}
                colorClass="bg-secondary"
              />
              <GaugeBar
                label="Glucides totaux"
                value={summary.carbsG}
                unit="g"
                goal={100}
                colorClass="bg-[#C78521]"
              />
              <GaugeBar
                label="Lipides"
                value={summary.fatG}
                unit="g"
                goal={65}
                colorClass="bg-[#8C4A3B]"
              />
            </div>

            {/* Micro-stats grid */}
            <div className="grid grid-cols-3 gap-2 rounded-[10px] bg-surface-warm/70 p-3 text-center">
              <div>
                <p className="text-[11px] text-ink-muted">Glucides nets</p>
                <p className="font-heading text-sm font-extrabold text-ink">
                  {Math.round(summary.netCarbsG)} g
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Fibres</p>
                <p className="font-heading text-sm font-extrabold text-ink">
                  {Math.round(summary.fiberG)} g
                </p>
              </div>
              <div>
                <p className="text-[11px] text-ink-muted">Sodium</p>
                <p
                  className={`font-heading text-sm font-extrabold ${
                    summary.sodiumMg > 2000 ? "text-primary" : "text-ink"
                  }`}
                >
                  {Math.round(summary.sodiumMg)} mg
                </p>
              </div>
            </div>

            {/* Live Dietary Flags */}
            <div className="flex flex-wrap gap-1.5">
              {summary.isVegan && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F2EA] px-2.5 py-1 text-[11px] font-bold text-[#2E5E3E]">
                  <Leaf className="h-3 w-3" aria-hidden="true" /> Vegan
                </span>
              )}
              {!summary.isVegan && summary.isVegetarian && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EDF5EE] px-2.5 py-1 text-[11px] font-bold text-[#386B49]">
                  <Leaf className="h-3 w-3" aria-hidden="true" /> Végétarien
                </span>
              )}
              {summary.isGlutenFree && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF3E1] px-2.5 py-1 text-[11px] font-bold text-[#7D5710]">
                  <WheatOff className="h-3 w-3" aria-hidden="true" /> Sans Gluten
                </span>
              )}
              {summary.isKeto && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EAE9] px-2.5 py-1 text-[11px] font-bold text-[#7A1D19]">
                  <Flame className="h-3 w-3" aria-hidden="true" /> Keto (&le; 15g nets)
                </span>
              )}
              {summary.proteinG >= 35 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEAE9] px-2.5 py-1 text-[11px] font-bold text-primary">
                  <Dumbbell className="h-3 w-3" aria-hidden="true" /> High Protein
                </span>
              )}
            </div>

            {/* Allergen Warnings */}
            {summary.allergens.length > 0 && (
              <div className="rounded-[10px] border border-primary/25 bg-[#FCEAE9]/40 p-3 text-xs text-ink flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold">Allergènes détectés : </span>
                  {summary.allergens.map((a) => ALLERGEN_LABELS[a] ?? a).join(", ")}.
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={copyOrderScript}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary px-4 text-sm font-bold text-white hover:bg-primary-hover transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Commande copiée !</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copier le script pour la caisse</span>
                  </>
                )}
              </button>
              <Link
                href={routes.prices()}
                className="flex min-h-[44px] w-full items-center justify-center rounded-[10px] border border-border bg-surface-warm px-4 text-xs font-bold text-ink hover:bg-border/60 transition-colors"
              >
                Voir le tableau comparatif complet des prix
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
