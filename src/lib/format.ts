export function formatUsd(amount: number): string {
  if (amount <= 0) return "Inclus";
  return `${amount.toFixed(2).replace(".", ",")} $`;
}

export function formatUsdAlways(amount: number): string {
  return `${amount.toFixed(2).replace(".", ",")} $`;
}

export function formatFrenchDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const months = [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ];
  if (!year || !month || !day || !months[month - 1]) return isoDate;
  return `${day} ${months[month - 1]} ${year}`;
}

export const GROUP_LABELS: Record<string, string> = {
  base: "Base",
  protein: "Protéine",
  rice: "Riz",
  beans: "Haricots",
  topping: "Garniture",
  salsa: "Salsa",
  side: "Accompagnement",
  drink: "Boisson",
};

export const GROUP_LABELS_PLURAL: Record<string, string> = {
  base: "bases",
  protein: "protéines",
  rice: "riz",
  beans: "haricots",
  topping: "garnitures",
  salsa: "salsas",
  side: "accompagnements",
  drink: "boissons",
};

export const DIETARY_LABELS: Record<string, string> = {
  vegan: "Vegan",
  vegetarien: "Végétarien",
  "sans-gluten": "Sans Gluten",
  keto: "Keto",
  "riche-en-proteines": "Riche en Protéines",
  "halal-friendly": "Option Halal (végé)",
  "faible-calorie": "Faible en Calories",
};

export const ALLERGEN_LABELS: Record<string, string> = {
  gluten: "Gluten (Blé)",
  lait: "Lait / Produits laitiers",
  soja: "Soja",
  oeuf: "Œuf",
  sulfites: "Sulfites",
};
