export interface SubcategoryGuide {
  keyFacts: string[];
  comparison: {
    heading: string;
    summary: string;
  };
  sampleOrder: {
    title: string;
    ingredients: string;
    calories: string;
    protein: string;
    priceUsd: string;
  };
  watchOut: string;
  relatedGuideSlug?: string;
  relatedGuideLabel?: string;
}

/**
 * Practical, intent-focused editorial briefings for each of the 13 subcategories.
 * Every entry provides concrete facts, a real comparison, an actionable sample order,
 * and an honest caution — zero fluff or keyword repetition.
 */
export const SUBCATEGORY_GUIDES: Record<string, SubcategoryGuide> = {
  burritos: {
    keyFacts: [
      "La grande tortilla de farine de blé ajoute 320 kcal, 50 g de glucides et 600 mg de sodium avant toute garniture.",
      "Le prix de base dépend uniquement de la protéine choisie (identique au Burrito Bowl).",
      "Vous pouvez demander un « double wrap » ou une tortilla chauffée à part pour mieux maîtriser les garnitures liquides.",
    ],
    comparison: {
      heading: "Burrito vs Burrito Bowl",
      summary:
        "À tarif égal, le Burrito Bowl évite 320 kcal et laisse souvent plus de place pour le riz et les haricots car l'équipier n'est pas limité par le pliage de la tortilla.",
    },
    sampleOrder: {
      title: "Burrito Classique Équilibré",
      ingredients: "Tortilla farine + Poulet grillé + Riz blanc + Haricots noirs + Légumes fajitas + Fresh Tomato Salsa + Fromage",
      calories: "~975 kcal",
      protein: "51 g protéines",
      priceUsd: "~9,85 $ HT",
    },
    watchOut:
      "Combiner plusieurs garnitures humides (haricots non égouttés, crème aigre, salsa rouge) fragilise la tortilla : demandez la salsa à part pour éviter qu'elle ne se déchire.",
    relatedGuideSlug: "double-portion-viande-riz-sans-supplement",
    relatedGuideLabel: "Lire notre guide pour optimiser les portions sans surcoût",
  },
  bowls: {
    keyFacts: [
      "Aucun gluten dans la recette de base du bol (contrairement au burrito roulé dans une tortilla de blé).",
      "Format le plus flexible : idéal pour demander « extra » riz, haricots, légumes fajitas ou salsas sans supplément.",
      "Permet d'ajouter une tortilla à part (~0,50 $) pour rouler son propre demi-burrito tout en gardant le volume du bol.",
    ],
    comparison: {
      heading: "Pourquoi le Bowl domine en rapport volume / calories",
      summary:
        "Sans les 320 kcal de la tortilla, vous pouvez intégrer du guacamole (230 kcal) ou du fromage (110 kcal) tout en restant sous le total calorique d'un burrito standard.",
    },
    sampleOrder: {
      title: "Bowl Fitness Poulet & Haricots Noirs",
      ingredients: "Riz brun + Haricots noirs + Poulet grillé + Légumes fajitas + Tomatillo-Green Salsa + Laitue romaine",
      calories: "~565 kcal",
      protein: "46 g protéines",
      priceUsd: "~9,85 $ HT",
    },
    watchOut:
      "Le sodium grimpe vite dès qu'on cumule plusieurs salsas et du fromage : privilégiez la Fresh Tomato Salsa (550 mg) plutôt que la salsa rouge si vous surveillez le sel.",
    relatedGuideSlug: "top-10-commandes-moins-500-calories",
    relatedGuideLabel: "Découvrir nos 10 combinaisons de bowls sous 500 calories",
  },
  tacos: {
    keyFacts: [
      "Trois options d'enveloppes : maïs souple, maïs croquant (sans gluten) ou farine de blé souple.",
      "Un lot de 3 tacos coûte le même prix de base qu'un burrito ou un bowl avec la même protéine.",
      "Idéal pour varier les saveurs : vous pouvez demander une salsa différente sur chaque taco.",
    ],
    comparison: {
      heading: "Tacos au maïs vs Tacos à la farine",
      summary:
        "Les 3 tortillas de maïs apportent environ 200 kcal (et zéro gluten) contre environ 250 kcal pour les 3 tortillas de farine souple.",
    },
    sampleOrder: {
      title: "3 Tacos Maïs Souple Barbacoa",
      ingredients: "3 tortillas maïs souple + Barbacoa + Haricots noirs + Fresh Tomato Salsa + Tomatillo-Green Salsa + Laitue",
      calories: "~545 kcal",
      protein: "34 g protéines",
      priceUsd: "~11,25 $ HT",
    },
    watchOut:
      "En quantité totale de riz et de haricots, 3 tacos contiennent nettement moins de volume qu'un Burrito Bowl au même tarif.",
    relatedGuideSlug: "comparatif-sur-place-app-chipotle-uber-eats",
    relatedGuideLabel: "Comparer les prix sur place, app Chipotle et livraison",
  },
  quesadillas: {
    keyFacts: [
      "Aux États-Unis, la quesadilla adulte est conçue pour la commande digitale (application mobile ou site Chipotle).",
      "Livrée dans un plateau compartimenté avec 3 accompagnements au choix (riz, haricots, salsas, crème aigre, etc.).",
      "La double dose de fromage Monterey Jack fondu en fait une option très gourmande mais riche en lipides saturés.",
    ],
    comparison: {
      heading: "Quesadilla vs Burrito au fromage",
      summary:
        "La quesadilla offre une texture grillée croustillante et 3 accompagnements séparés, mais revient généralement ~0,50 $ à 1,00 $ plus cher qu'un burrito pour un volume global moindre.",
    },
    sampleOrder: {
      title: "Quesadilla Steak & 3 Sides Équilibrés",
      ingredients: "Quesadilla Steak & Monterey Jack + côtés : Haricots noirs, Légumes fajitas, Fresh Tomato Salsa",
      calories: "~865 kcal",
      protein: "46 g protéines",
      priceUsd: "~11,95 $ HT",
    },
    watchOut:
      "Choisir du guacamole ou du queso blanco parmi vos 3 accompagnements peut s'ajouter en supplément selon la configuration de la commande.",
    relatedGuideSlug: "guide-programme-fidelite-chipotle-rewards",
    relatedGuideLabel: "Cumuler des points sur l'app avec Chipotle Rewards",
  },
  salades: {
    keyFacts: [
      "La base Supergreens (laitue romaine, jeunes pousses de chou kale et épinards) apporte seulement 15 kcal.",
      "Les Lifestyle Bowls (Keto, High Protein, Plant Powered) utilisent cette base sans surcoût par rapport à un bowl classique.",
      "Vous pouvez demander une demi-portion de riz au fond de votre salade sans supplément.",
    ],
    comparison: {
      heading: "Salade avec vinaigrette vs Salade aux salsas",
      summary:
        "Remplacer la vinaigrette au miel (220 kcal, 12 g de sucres) par une salsa fraîche (15 à 25 kcal) et un trait de citron vert réduit l'apport calorique de près de 200 kcal.",
    },
    sampleOrder: {
      title: "Salade Protéinée Supergreens",
      ingredients: "Base Supergreens + Poulet grillé + Haricots noirs + Légumes fajitas + Tomatillo-Green Salsa + Guacamole",
      calories: "~580 kcal",
      protein: "44 g protéines",
      priceUsd: "~12,80 $ HT",
    },
    watchOut:
      "La Chipotle-Honey Vinaigrette contient du miel (non vegan) et représente à elle seule près d'un tiers des calories d'une salade légère.",
    relatedGuideSlug: "top-10-commandes-moins-500-calories",
    relatedGuideLabel: "Voir nos 10 salades et bowls sous 500 calories",
  },
  "accompagnements-et-boissons": {
    keyFacts: [
      "Un sachet régulier de chips tortilla frites au citron vert représente 540 kcal à lui seul.",
      "Le guacamole (~2,95 $) et le queso blanco (~1,75 $) sont les deux suppléments les plus fréquents en caisse.",
      "Les salsas demandées à part dans un pot sont gratuites avec un plat principal.",
    ],
    comparison: {
      heading: "Chips & Guacamole vs Chips & Queso Blanco",
      summary:
        "Les deux duos tournent autour de 770 à 780 kcal : le guacamole apporte davantage de fibres (6 g) et de graisses insaturées, tandis que le queso blanco est moins cher (~1,20 $ d'écart).",
    },
    sampleOrder: {
      title: "Partage malin à deux",
      ingredients: "1 sachet de Chips & Guacamole partagé (385 kcal / pers.) + 1 eau gazeuse ou Agua Fresca légère",
      calories: "~385 kcal / pers.",
      protein: "5 g protéines",
      priceUsd: "~4,95 $ HT (à partager)",
    },
    watchOut:
      "Les grandes portions de chips (Large Chips & Guac) dépassent 1 000 kcal : vérifiez toujours la taille sélectionnée sur l'application.",
    relatedGuideSlug: "comparatif-sur-place-app-chipotle-uber-eats",
    relatedGuideLabel: "Éviter les majorations de prix sur les extras en livraison",
  },
  "prise-de-masse": {
    keyFacts: [
      "Le poulet grillé (32 g prot / 180 kcal) et le steak (21 g prot / 150 kcal) offrent les meilleures densités protéiques de la carte.",
      "Doubler gratuitement le riz et les haricots noirs ajoute +12 g de protéines végétales et ~340 kcal complexes sans payer un centime de plus.",
      "L'option double viande (+3,95 $ à +5,25 $) permet d'atteindre facilement 60 à 80 g de protéines dans un seul repas.",
    ],
    comparison: {
      heading: "Double Poulet vs Moitié Poulet / Moitié Steak",
      summary:
        "Le double poulet (64 g prot, ~13,80 $) offre le meilleur rapport protéines/dollar ; le moitié-moitié coûte le prix de la viande la plus chère (steak) mais varie les saveurs.",
    },
    sampleOrder: {
      title: "Bol Prise de Masse 80 g Protéines",
      ingredients: "Burrito Bowl + Double Poulet + Riz brun + Double Haricots noirs + Fromage + Fresh Tomato Salsa",
      calories: "~975 kcal",
      protein: "86 g protéines",
      priceUsd: "~13,80 $ HT",
    },
    watchOut:
      "Les repas hyperprotéinés doubles dépassent facilement 2 000 mg de sodium : limitez les salsas salées et buvez suffisamment d'eau.",
    relatedGuideSlug: "double-portion-viande-riz-sans-supplement",
    relatedGuideLabel: "Lire toutes les astuces légales pour maximiser ses portions",
  },
  "perte-de-poids": {
    keyFacts: [
      "Passer d'un burrito à un bowl ou une salade économise immédiatement 320 kcal sans réduire la quantité de protéines.",
      "Les légumes fajitas (20 kcal), la laitue romaine (5 kcal) et les salsas tomatillo/tomate (15 à 30 kcal) créent un gros volume rassasiant.",
      "Demander « light rice » (demi-portion de riz) divise les glucides par deux tout en conservant le goût citron-coriandre.",
    ],
    comparison: {
      heading: "Steak (150 kcal) vs Poulet (180 kcal) vs Barbacoa (170 kcal)",
      summary:
        "Le steak est le plus léger en calories (150 kcal, 21 g prot), mais le poulet offre 11 g de protéines supplémentaires pour seulement 30 kcal de plus — idéal pour la satiété en sèche.",
    },
    sampleOrder: {
      title: "Bol Sèche Haute Satiété (< 450 kcal)",
      ingredients: "Laitue romaine + Poulet grillé + Haricots noirs + Double Légumes fajitas + Fresh Tomato Salsa + Tomatillo-Green Salsa",
      calories: "~395 kcal",
      protein: "42 g protéines",
      priceUsd: "~9,85 $ HT",
    },
    watchOut:
      "Méfiez-vous du duo « sour cream + fromage + guacamole » qui ajoute à lui seul 450 kcal dans un bol pourtant perçu comme léger.",
    relatedGuideSlug: "top-10-commandes-moins-500-calories",
    relatedGuideLabel: "Explorer le Top 10 des commandes à moins de 500 calories",
  },
  "keto-et-low-carb": {
    keyFacts: [
      "Pour rester sous 12–15 g de glucides nets, retirez impérativement riz, haricots, tortilla, chips et Corn Salsa.",
      "Le guacamole (2 g de glucides nets grâce à ses 6 g de fibres), le fromage (1 g) et la crème aigre (2 g) constituent votre base lipidique.",
      "Toutes les viandes grillées/braisées contiennent 0 à 2 g de glucides nets par portion de 4 oz.",
    ],
    comparison: {
      heading: "Salsas Keto vs Salsa Piège",
      summary:
        "Fresh Tomato (3 g glucides nets), Tomatillo-Green (4 g) et Tomatillo-Red (3 g) passent très bien en keto, contrairement à la Roasted Chili-Corn Salsa (13 g de glucides nets).",
    },
    sampleOrder: {
      title: "Bol Keto Carnitas & Guacamole (~10 g glucides nets)",
      ingredients: "Laitue romaine + Carnitas + Guacamole + Fromage Monterey Jack + Crème aigre + Fresh Tomato Salsa",
      calories: "~690 kcal",
      protein: "31 g protéines",
      priceUsd: "~13,45 $ HT",
    },
    watchOut:
      "Les Sofritas (tofu braisé) apportent 6 g de glucides nets et les légumes fajitas 4 g : surveillez le cumul si vous visez un seuil strict sous 20 g par jour.",
    relatedGuideSlug: "top-10-commandes-moins-500-calories",
    relatedGuideLabel: "Voir nos autres commandes légères et low-carb",
  },
  vegan: {
    keyFacts: [
      "Haricots noirs, haricots pinto, riz blanc, riz brun, légumes fajitas, chips et toutes les salsas sont 100 % végétaux.",
      "Le Veggie Bowl inclut le guacamole sans supplément (économie moyenne de 2,95 $).",
      "Les Sofritas (tofu biologique braisé aux piments poblanos) apportent 8 g de protéines végétales par portion.",
    ],
    comparison: {
      heading: "Veggie Bowl (guac gratuit) vs Sofritas Bowl",
      summary:
        "Le Veggie Bowl est plus économique si vous voulez du guacamole ; le Sofritas Bowl (avec haricots noirs) monte plus haut en protéines végétales (~20 g de protéines au total).",
    },
    sampleOrder: {
      title: "Bowl Vegan Complet Protéiné",
      ingredients: "Riz brun + Double Haricots noirs + Sofritas + Légumes fajitas + Fresh Tomato Salsa + Laitue romaine",
      calories: "~670 kcal",
      protein: "29 g protéines",
      priceUsd: "~9,85 $ HT",
    },
    watchOut:
      "Évitez la vinaigrette au miel (contient du miel), le fromage Monterey Jack, la crème aigre et le queso blanco.",
    relatedGuideSlug: "reproduire-poulet-marine-riz-citron-coriandre",
    relatedGuideLabel: "Préparer le riz citron-coriandre et le guacamole maison",
  },
  vegetarien: {
    keyFacts: [
      "Le fromage Monterey Jack et le Queso Blanco Chipotle sont élaborés avec des enzymes d'origine végétale (sans présure animale).",
      "Cumuler haricots noirs (8 g), Sofritas (8 g), fromage (6 g) et riz brun (4 g) atteint facilement 26 à 34 g de protéines sans viande.",
      "Sur un plat Veggie (sans Sofritas), le guacamole est offert gratuitement.",
    ],
    comparison: {
      heading: "Fromage Monterey Jack vs Queso Blanco",
      summary:
        "Le fromage râpé est inclus gratuitement (110 kcal, 6 g prot), tandis que le Queso Blanco coûte ~1,75 $ en supplément (120 kcal, 5 g prot).",
    },
    sampleOrder: {
      title: "Veggie Bowl Gourmand (Guac Inclus)",
      ingredients: "Riz blanc + Haricots pinto + Légumes fajitas + Guacamole (gratuit) + Fromage + Corn Salsa + Tomatillo-Green Salsa",
      calories: "~795 kcal",
      protein: "22 g protéines",
      priceUsd: "~9,85 $ HT",
    },
    watchOut:
      "Si vous ne consommez pas de miel, pensez à écarter la Chipotle-Honey Vinaigrette sur les salades.",
    relatedGuideSlug: "double-portion-viande-riz-sans-supplement",
    relatedGuideLabel: "Optimiser les garnitures gratuites sur un bol végétarien",
  },
  "sans-gluten": {
    keyFacts: [
      "Un seul ingrédient de toute la carte contient du gluten par recette : la tortilla de farine de blé.",
      "Les bowls, salades, tacos au maïs, toutes les viandes, riz, haricots, salsas, guacamole, queso blanco et chips de maïs sont formulés sans gluten.",
      "Les chips sont frites dans des friteuses dédiées au maïs (pas de panure ni de blé dans l'huile).",
    ],
    comparison: {
      heading: "Burrito Bowl vs 3 Tacos au Maïs",
      summary:
        "Les deux formats sont sans gluten par recette, mais le Burrito Bowl minimise les manipulations manuelles sur la ligne (moins de contact avec les gants ayant touché les tortillas de farine).",
    },
    sampleOrder: {
      title: "Bowl Sans Gluten Classique",
      ingredients: "Riz blanc + Haricots noirs + Poulet grillé + Légumes fajitas + Fresh Tomato Salsa + Guacamole",
      calories: "~795 kcal",
      protein: "46 g protéines",
      priceUsd: "~12,80 $ HT",
    },
    watchOut:
      "En cas de maladie cœliaque ou d'allergie sévère, signalez « gluten allergy » dès le début de la file afin que le personnel change de gants et puise le fromage et la salade dans des bacs neufs.",
    relatedGuideSlug: "top-10-commandes-moins-500-calories",
    relatedGuideLabel: "Découvrir nos bowls sans gluten sous 500 calories",
  },
  halal: {
    keyFacts: [
      "Transparence absolue : aucune viande servie chez Chipotle aux États-Unis (poulet, steak, barbacoa, carnitas) n'est certifiée halal.",
      "Tous les ingrédients végétaux (Sofritas, riz, haricots noirs et pinto, légumes fajitas, salsas, guacamole, chips) sont garantis sans viande, sans saindoux et sans alcool.",
      "Les fromages Monterey Jack et Queso Blanco utilisent des enzymes végétales (sans présure animale).",
    ],
    comparison: {
      heading: "Sofritas Bowl vs Veggie Bowl (Guacamole gratuit)",
      summary:
        "Le Sofritas Bowl offre une texture proche de la viande hachée épicée (tofu biologique braisé, 8 g de protéines), tandis que le Veggie Bowl mise sur le guacamole offert gratuitement.",
    },
    sampleOrder: {
      title: "Bowl Halal-Friendly Riche en Protéines Végétales",
      ingredients: "Riz brun + Double Haricots noirs + Sofritas + Fromage Monterey Jack + Légumes fajitas + Fresh Tomato Salsa",
      calories: "~775 kcal",
      protein: "35 g protéines",
      priceUsd: "~9,85 $ HT",
    },
    watchOut:
      "Les Carnitas (porc) se trouvent sur la même ligne chaude que les autres protéines : n'hésitez pas à demander un changement de gants ou d'ustensiles par précaution.",
    relatedGuideSlug: "reproduire-poulet-marine-riz-citron-coriandre",
    relatedGuideLabel: "Cuisiner la recette du poulet mariné adobo halal à la maison",
  },
};
