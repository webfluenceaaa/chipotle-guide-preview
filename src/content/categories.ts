import type { Category, Subcategory } from "./schemas";

export const rawCategories: Category[] = [
  {
    id: "cat-menu-prix",
    slug: "menu-et-prix",
    name: "Menu & Prix",
    shortLabel: "Menu & Prix",
    description:
      "Tous les formats Chipotle aux États-Unis (Burritos, Bowls, Tacos, Quesadillas, Salades) avec prix moyens en dollars ($) et fiches nutritionnelles complètes.",
    intro:
      "Explorez l'ensemble de la carte Chipotle Mexican Grill aux États-Unis. Chaque format, protéine et garniture dispose de sa fiche détaillée avec prix moyen en USD, calories, macronutriments et compatibilité alimentaire.",
    image: "/images/hero-bowl.webp",
    imageAlt: "Bol burrito Chipotle garni de poulet grillé, riz citron-coriandre, haricots noirs et guacamole",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 1,
    seo: {
      title: "Menu Chipotle & Prix US ($) — Guide Complet",
      description:
        "Découvrez tous les plats Chipotle aux États-Unis : burritos, bowls, tacos, quesadillas, salades et accompagnements avec prix en dollars ($) et calories.",
      noindex: false,
    },
    faq: [
      {
        question: "Pourquoi les prix Chipotle varient-ils d'un restaurant à l'autre ?",
        answer:
          "Chipotle applique une tarification géographique aux États-Unis : les restaurants en centre-ville de New York, San Francisco ou dans les aéroports sont généralement 10 à 20 % plus chers que les zones résidentielles. Les prix indiqués ici sont des moyennes nationales en USD hors taxes.",
      },
      {
        question: "Quels accompagnements sont inclus gratuitement dans un Bowl ou un Burrito ?",
        answer:
          "Le riz (blanc ou brun), les haricots (noirs ou pinto), les légumes fajitas, les quatre salsas, le fromage, la crème aigre et la laitue romaine sont inclus sans supplément. Seuls le guacamole, le queso blanco et la double viande sont facturés en extra.",
      },
      {
        question: "Le guacamole est-il gratuit dans un plat végétarien ?",
        answer:
          "Oui ! Si vous commandez un plat Veggie (sans viande ni Sofritas), le guacamole est inclus gratuitement à la place de la protéine principale.",
      },
    ],
  },
  {
    id: "cat-nutrition",
    slug: "nutrition-et-calculateur",
    name: "Nutrition & Calculateur",
    shortLabel: "Nutrition & Macros",
    description:
      "Optimisez vos calories et vos macronutriments chez Chipotle : prise de masse riche en protéines, perte de poids sous 500 kcal ou menus keto low-carb.",
    intro:
      "Que vous suiviez un programme sportif ou que vous cherchiez simplement un déjeuner équilibré dans la file d'attente, nos guides nutritionnels et notre calculateur interactif vous permettent de maîtriser chaque calorie et chaque gramme de protéine.",
    image: "/images/healthy-salad-bowl.webp",
    imageAlt: "Salade fitness barbacoa faible en glucides avec légumes fajitas, haricots noirs et guacamole",
    status: "published",
    publishedAt: "2026-01-12",
    updatedAt: "2026-12-15",
    order: 2,
    seo: {
      title: "Nutrition Chipotle & Macros — Guides Objectifs",
      description:
        "Optimisez vos calories et protéines chez Chipotle : sélections prise de masse, perte de poids sous 500 calories et options keto low-carb détaillées.",
      noindex: false,
    },
    faq: [
      {
        question: "Quelle est la protéine Chipotle avec le meilleur ratio protéines/calories ?",
        answer:
          "Le poulet grillé (Chicken) offre 32 g de protéines pour 180 kcal (soit environ 17,8 g pour 100 kcal), suivi de près par la Barbacoa (24 g pour 170 kcal) et le Steak (21 g pour 150 kcal).",
      },
      {
        question: "La tortilla de farine du burrito ajoute-t-elle beaucoup de calories ?",
        answer:
          "Oui, la grande tortilla de farine pèse à elle seule environ 320 kcal, 50 g de glucides et 9 g de lipides. Choisir un Burrito Bowl permet d'économiser ces 320 kcal tout en offrant souvent une portion légèrement plus généreuse.",
      },
    ],
  },
  {
    id: "cat-hacks",
    slug: "menu-secret-et-astuces",
    name: "Menu Secret & Astuces (Hacks)",
    shortLabel: "Hacks & Menu Secret",
    description:
      "Toutes les astuces légales pour maximiser vos portions, payer moins cher en caisse, maîtriser Chipotle Rewards et commander le menu secret.",
    intro:
      "Du célèbre hack moitié-moitié (half-and-half) aux commandes hors-carte comme le Quesarito ou les Nachos maison, découvrez les techniques vérifiées pour obtenir le meilleur rapport qualité-prix-protéines chez Chipotle.",
    image: "/images/burrito-editorial.webp",
    imageAlt: "Burrito au steak grillé coupé en deux révélant riz, haricots noirs, maïs et guacamole",
    status: "published",
    publishedAt: "2026-01-15",
    updatedAt: "2026-12-15",
    order: 3,
    seo: {
      title: "Hacks Chipotle & Menu Secret — Astuces & Économies",
      description:
        "Astuces légales pour avoir plus de viande et de riz, commander sur place vs Uber Eats, utiliser Chipotle Rewards et réussir les commandes du menu secret.",
      noindex: false,
    },
    faq: [
      {
        question: "Les astuces du menu secret fonctionnent-elles dans tous les Chipotle ?",
        answer:
          "Les hacks utilisant des ingrédients standard (half-and-half protéines, extra riz/haricots, tortillas à côté, vinaigrette à part) fonctionnent partout. Les commandes assemblées complexes comme le Quesarito dépendent de l'affluence et de l'acceptation de l'équipe en restaurant.",
      },
      {
        question: "Y a-t-il une différence de prix entre le restaurant et Uber Eats ?",
        answer:
          "Oui, les plateformes de livraison tierces majorent généralement les prix du menu de 15 à 30 %, auxquels s'ajoutent les frais de service, de livraison et le pourboire.",
      },
    ],
  },
  {
    id: "cat-regimes",
    slug: "regimes-speciaux-et-allergenes",
    name: "Régimes Spéciaux & Allergènes",
    shortLabel: "Régimes & Allergènes",
    description:
      "Guides clairs pour manger chez Chipotle selon vos contraintes alimentaires : vegan, végétarien, sans gluten, keto et précisions sur l'option halal.",
    intro:
      "La personnalisation à la commande fait de Chipotle l'une des enseignes fast-casual les plus flexibles pour les régimes spécifiques. Consultez nos tableaux d'allergènes et nos combinaisons sûres, avec une transparence totale sur les risques de contamination croisée.",
    image: "/images/tacos-quesadilla.webp",
    imageAlt: "Tacos souples au maïs et quesadilla dorée servis avec guacamole, salsa verde et citron vert",
    status: "published",
    publishedAt: "2026-01-18",
    updatedAt: "2026-12-15",
    order: 4,
    seo: {
      title: "Régimes Spéciaux & Allergènes Chipotle — Guide Fiable",
      description:
        "Options vegan, végétariennes, sans gluten et halal-friendly chez Chipotle : tableau complet des allergènes et conseils pour commander en toute sécurité.",
      noindex: false,
    },
    faq: [
      {
        question: "Les viandes Chipotle aux États-Unis sont-elles certifiées halal ?",
        answer:
          "Non, les viandes Chipotle aux États-Unis ne sont pas certifiées halal. Les clients cherchant une option strictement halal privilégient généralement les Sofritas (tofu biologique braisé), le Veggie Bowl avec guacamole, ou les haricots noirs et pinto.",
      },
      {
        question: "Quels ingrédients Chipotle contiennent du gluten ?",
        answer:
          "Les tortillas de farine (burrito, quesadilla et soft tacos farine) contiennent du blé (gluten). Tous les autres ingrédients de la ligne (riz, haricots, viandes, salsas, guacamole, queso, chips de maïs) sont formulés sans gluten, bien qu'un risque minime de contamination croisée existe sur la ligne de préparation.",
      },
    ],
  },
  {
    id: "cat-copycat",
    slug: "recettes-maison",
    name: "Recettes Maison (Copycat)",
    shortLabel: "Recettes Copycat",
    description:
      "Reproduisez le goût authentique du poulet mariné adobo, du riz citron-coriandre et du guacamole maison à moindre coût dans votre cuisine.",
    intro:
      "Envie de préparer un meal-prep façon Chipotle pour toute la semaine ? Nos recettes copycat testées détaillent les marinades, épices exactes, temps de cuisson et macros pour un résultat ultra fidèle à la maison.",
    image: "/images/copycat-cooking.webp",
    imageAlt: "Ingrédients frais pour recettes Chipotle maison : poulet mariné grillé, riz citron-coriandre, avocats et épices",
    status: "published",
    publishedAt: "2026-01-20",
    updatedAt: "2026-12-15",
    order: 5,
    seo: {
      title: "Recettes Maison Chipotle (Copycat) — Meal Prep & Goût",
      description:
        "Reproduisez le poulet mariné chipotle-adobo, le riz blanc citron-coriandre, le guacamole et les haricots noirs chez vous avec nos recettes détaillées.",
      noindex: false,
    },
    faq: [
      {
        question: "Quel est l'ingrédient secret du riz citron-coriandre de Chipotle ?",
        answer:
          "La cuisson avec une feuille de laurier et un filet d'huile neutre, suivie d'un assaisonnement généreux après cuisson au jus de citron vert frais, de coriandre hachée finement et de sel.",
      },
      {
        question: "Peut-on congeler le poulet mariné copycat ?",
        answer:
          "Oui, vous pouvez mariner et congeler les hauts de cuisse désossés jusqu'à 3 mois, ou cuire le poulet pour 4 jours de meal-prep au réfrigérateur.",
      },
    ],
  },
];

export const rawSubcategories: Subcategory[] = [
  // Menu & Prix
  {
    id: "sub-burritos",
    slug: "burritos",
    categorySlug: "menu-et-prix",
    name: "Burritos",
    description: "Le format emblématique roulé dans une grande tortilla de farine de blé chaude.",
    intro: "Roulé à la demande dans une tortilla vapeur de 320 kcal, le burrito Chipotle associe base, protéine et garnitures à volonté. Découvrez les prix et macros selon votre protéine.",
    image: "/images/burrito-editorial.webp",
    imageAlt: "Burrito steak grillé enveloppé à moitié dans du papier aluminium",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 1,
    seo: {
      title: "Burritos Chipotle : Prix US ($), Calories & Combinaisons",
      description: "Guide des burritos Chipotle : coût moyen en dollars ($), apport calorique de la tortilla (320 kcal) et meilleures associations de garnitures.",
      noindex: false,
    },
    faq: [
      {
        question: "Peut-on demander un double enveloppement de burrito gratuitement ?",
        answer: "Oui, vous pouvez demander une deuxième tortilla pour solidifier un burrito très garni, mais la seconde tortilla peut être facturée environ 0,50 $ selon le restaurant et ajoute 320 kcal.",
      },
    ],
  },
  {
    id: "sub-bowls",
    slug: "bowls",
    categorySlug: "menu-et-prix",
    name: "Burrito Bowls",
    description: "Le format préféré des amateurs de fitness : toutes les saveurs sans la tortilla.",
    intro: "Servi dans un bol en fibres moulées, le Burrito Bowl offre souvent un volume généreux tout en économisant 320 kcal par rapport au burrito classique.",
    image: "/images/hero-bowl.webp",
    imageAlt: "Burrito bowl complet au poulet grillé avec riz, haricots et guacamole",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 2,
    seo: {
      title: "Burrito Bowls Chipotle : Prix, Macros & Personnalisation",
      description: "Tout savoir sur les Burrito Bowls Chipotle aux États-Unis : prix moyens, options riches en protéines et astuces pour un bol équilibré.",
      noindex: false,
    },
    faq: [
      {
        question: "Un Bowl contient-il plus de nourriture qu'un Burrito ?",
        answer: "En pratique, oui : n'ayant pas la contrainte physique de fermer la tortilla sans la déchirer, les équipiers ajoutent plus facilement une portion généreuse de riz, haricots et salsas.",
      },
    ],
  },
  {
    id: "sub-tacos",
    slug: "tacos",
    categorySlug: "menu-et-prix",
    name: "Tacos",
    description: "Lot de 3 tacos en tortilla de maïs souple, farine souple ou coque croustillante.",
    intro: "Commandables à l'unité ou par 3, les tacos Chipotle permettent de contrôler facilement ses portions ou de panacher les salsas.",
    image: "/images/tacos-quesadilla.webp",
    imageAlt: "Trois tacos souples au maïs garnis de salsa verde et coriandre fraîche",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 3,
    seo: {
      title: "Tacos Chipotle : Prix US, Calories & Tortillas Sans Gluten",
      description: "Comparez les 3 tacos Chipotle (maïs souple, maïs croquant ou farine) : calories par tortilla, prix moyens et garnitures idéales.",
      noindex: false,
    },
    faq: [
      {
        question: "Les tacos au maïs Chipotle sont-ils sans gluten ?",
        answer: "Oui, les coques croquantes et les tortillas souples au maïs sont formulées sans blé ni gluten, contrairement aux tortillas de farine. En cas de maladie cœliaque, demandez au personnel de changer de gants pour limiter tout contact croisé.",
      },
      {
        question: "Peut-on commander moins de 3 tacos chez Chipotle ?",
        answer: "Oui, dans la plupart des restaurants Chipotle américains, il est possible de commander 1 ou 2 tacos à l'unité au comptoir, même si le lot de 3 tacos reste le format standard sur l'application.",
      },
    ],
  },
  {
    id: "sub-quesadillas",
    slug: "quesadillas",
    categorySlug: "menu-et-prix",
    name: "Quesadillas",
    description: "Tortilla pressée au grill avec fromage fondu Monterey Jack et 3 accompagnements à part.",
    intro: "Commandée principalement via l'application ou en ligne aux États-Unis, la quesadilla Chipotle est livrée avec un plateau de trois accompagnements au choix.",
    image: "/images/tacos-quesadilla.webp",
    imageAlt: "Quesadilla mexicaine croustillante coupée en triangles au fromage fondu",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 4,
    seo: {
      title: "Quesadilla Chipotle : Prix, Calories & Accompagnements",
      description: "Tout sur la quesadilla Chipotle : prix moyen en dollars ($), fonctionnement des 3 sides inclus et profil nutritionnel complet.",
      noindex: false,
    },
    faq: [
      {
        question: "Peut-on commander une quesadilla adulte au comptoir chez Chipotle ?",
        answer: "Aux États-Unis, la quesadilla adulte est officiellement une exclusivité digitale (application mobile et site web Chipotle) car sa cuisson requiert le four dédié de la ligne digitale. Certains restaurants l'acceptent en heure creuse, sans garantie.",
      },
      {
        question: "Quels sont les 3 accompagnements inclus avec la quesadilla ?",
        answer: "Vous pouvez choisir 3 petits pots à part parmi les salsas, le riz, les haricots, la crème aigre, le guacamole ou le queso blanco (les extras premium comme le guacamole ou le queso peuvent entraîner un supplément selon le choix).",
      },
    ],
  },
  {
    id: "sub-salades",
    slug: "salades",
    categorySlug: "menu-et-prix",
    name: "Salades & Lifestyle Bowls",
    description: "Bases légères de laitue romaine et mélange Supergreens pour repas frais et low-carb.",
    intro: "Idéales pour les objectifs minceur, keto ou faible index glycémique, les salades et Lifestyle Bowls remplacent tout ou partie du riz par un mélange de jeunes pousses.",
    image: "/images/healthy-salad-bowl.webp",
    imageAlt: "Salade fraîche barbacoa avec laitue romaine, poivrons grillés et guacamole",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 5,
    seo: {
      title: "Salades & Lifestyle Bowls Chipotle : Prix & Nutrition",
      description: "Découvrez les salades et Lifestyle Bowls Chipotle : calories réduites, options Keto/High Protein et valeur nutritionnelle de la vinaigrette.",
      noindex: false,
    },
    faq: [
      {
        question: "Combien de calories apporte la vinaigrette au miel Chipotle ?",
        answer: "La Chipotle-Honey Vinaigrette apporte environ 220 kcal par portion complète de 2 oz. Pour garder une salade légère, demandez-la à part et utilisez une demi-portion, ou remplacez-la par de la Fresh Tomato Salsa (25 kcal).",
      },
      {
        question: "Quelle est la différence entre une Salade classique et un Lifestyle Bowl ?",
        answer: "Les Lifestyle Bowls (Keto, High Protein, Balanced Macros, Plant Powered) sont des combinaisons pré-assemblées sur l'application utilisant souvent la base Supergreens (romaine, pousses de chou kale et épinards) au même tarif qu'un bowl classique.",
      },
    ],
  },
  {
    id: "sub-accompagnements",
    slug: "accompagnements-et-boissons",
    categorySlug: "menu-et-prix",
    name: "Accompagnements & Boissons",
    description: "Chips tortilla au citron vert, guacamole, queso blanco, salsas et boissons fraîches.",
    intro: "Comparez le coût et les calories réelles des extras les plus populaires : saviez-vous qu'une portion de chips ajoute à elle seule 540 kcal à votre commande ?",
    image: "/images/chips-guac-sides.webp",
    imageAlt: "Bol de chips tortilla salées au citron vert avec guacamole, queso blanco et salsa rouge",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    order: 6,
    seo: {
      title: "Accompagnements & Boissons Chipotle : Chips, Guac, Queso",
      description: "Prix US et calories des chips tortilla, guacamole, queso blanco, salsas et boissons Chipotle pour éviter les mauvaises surprises caloriques.",
      noindex: false,
    },
    faq: [
      {
        question: "Pourquoi les chips Chipotle sont-elles si caloriques ?",
        answer: "Frites chaque matin dans l'huile de tournesol puis assaisonnées au citron vert et au sel, une portion régulière de chips apporte 540 kcal (et jusqu'à 770–780 kcal avec du guacamole ou du queso blanco). L'idéal est de partager le sachet à deux.",
      },
      {
        question: "Les salsas demandées à part sont-elles payantes ?",
        answer: "Non : demander une salsa (Fresh Tomato, Tomatillo-Green, Tomatillo-Red ou Corn Salsa) dans un petit pot à côté est inclus gratuitement avec votre plat principal.",
      },
    ],
  },

  // Nutrition & Calculateur
  {
    id: "sub-prise-masse",
    slug: "prise-de-masse",
    categorySlug: "nutrition-et-calculateur",
    name: "Prise de masse (High Protein)",
    description: "Combinaisons dépassant les 50 à 75 g de protéines avec un bon apport en glucides complexes.",
    intro: "Maximisez vos protéines à prix maîtrisé en combinant les meilleures viandes maigres, double ration de haricots et riz complet.",
    image: "/images/hero-bowl.webp",
    imageAlt: "Bol hyperprotéiné au poulet grillé double portion avec riz et haricots noirs",
    status: "published",
    publishedAt: "2026-01-12",
    updatedAt: "2026-12-15",
    order: 1,
    seo: {
      title: "Chipotle Prise de Masse : Commandes High Protein (60g+)",
      description: "Les meilleures commandes Chipotle riches en protéines pour la musculation et la prise de masse : macros détaillées et astuces budget.",
      noindex: false,
    },
    faq: [
      {
        question: "Quelle viande Chipotle offre le meilleur ratio protéines / prix ?",
        answer: "Le poulet grillé (Chicken) reste le champion incontesté : 32 g de protéines pour 180 kcal au prix d'entrée le plus bas (~9,85 $ HT). En double portion, vous atteignez 64 g de protéines uniquement avec la viande.",
      },
      {
        question: "Comment dépasser 70 g de protéines sans exploser le budget ?",
        answer: "Associez une double portion de poulet (64 g), une double ration de haricots noirs gratuite (+16 g) et du riz brun (+4 g) dans un Burrito Bowl : vous dépassez 80 g de protéines pour environ 13,80 $ HT.",
      },
    ],
  },
  {
    id: "sub-perte-poids",
    slug: "perte-de-poids",
    categorySlug: "nutrition-et-calculateur",
    name: "Perte de poids (Low Calorie)",
    description: "Plats rassasiants sous la barre des 500 calories sans sacrifier la gourmandise ni les protéines.",
    intro: "L'astuce clé : une base de laitue romaine, une protéine grillée, des légumes fajitas à volonté et les salsas fraîches ultra peu caloriques.",
    image: "/images/healthy-salad-bowl.webp",
    imageAlt: "Bol léger sous 500 calories avec barbacoa, légumes fajitas et salsa verde",
    status: "published",
    publishedAt: "2026-01-12",
    updatedAt: "2026-12-15",
    order: 2,
    seo: {
      title: "Chipotle Perte de Poids : Repas à Moins de 500 Calories",
      description: "Commandez chez Chipotle en déficit calorique : garnitures à privilégier, pièges caloriques à éviter et idées sous 500 kcal.",
      noindex: false,
    },
    faq: [
      {
        question: "Quels ingrédients font le plus grimper les calories chez Chipotle ?",
        answer: "Les quatre principaux accélérateurs caloriques sont les chips tortilla (540 kcal), la grande tortilla de farine du burrito (320 kcal), le guacamole (230 kcal) et la vinaigrette au miel (220 kcal). Les retirer ou les diviser par deux économise immédiatement plusieurs centaines de calories.",
      },
      {
        question: "Peut-on manger un bol rassasiant sous 450 kcal chez Chipotle ?",
        answer: "Oui : une base de laitue romaine (5 kcal), poulet grillé ou steak (150–180 kcal), haricots noirs (130 kcal), double légumes fajitas (40 kcal) et salsa verde ou tomate fraîche (15–25 kcal) forment un repas très volumineux autour de 360 à 400 kcal avec 30 à 40 g de protéines.",
      },
    ],
  },
  {
    id: "sub-keto",
    slug: "keto-et-low-carb",
    categorySlug: "nutrition-et-calculateur",
    name: "Keto & Low-Carb",
    description: "Moins de 10 à 15 g de glucides nets grâce aux bowls sans riz ni haricots.",
    intro: "Associez salade romaine, protéine grasse ou maigre, guacamole, fromage, crème aigre et salsa fraîche pour un repas cétogène parfaitement équilibré.",
    image: "/images/healthy-salad-bowl.webp",
    imageAlt: "Bol keto low-carb avec viande grillée, guacamole, fromage et salsa tomatillo",
    status: "published",
    publishedAt: "2026-01-12",
    updatedAt: "2026-12-15",
    order: 3,
    seo: {
      title: "Menu Keto & Low-Carb Chipotle : Glucides Nets & Idées",
      description: "Composez un bol Chipotle compatible Keto (< 12 g de glucides nets) : ingrédients autorisés, salsas à éviter et macros vérifiées.",
      noindex: false,
    },
    faq: [
      {
        question: "Quelles salsas sont autorisées dans un bol Keto Chipotle ?",
        answer: "Privilégiez la Fresh Tomato Salsa (3 g de glucides nets), la Tomatillo-Green Chili Salsa (4 g) ou la Tomatillo-Red Chili Salsa (3 g). Évitez en revanche la Roasted Chili-Corn Salsa qui contient 13 g de glucides nets à elle seule.",
      },
      {
        question: "Le guacamole est-il compatible avec un régime cétogène ?",
        answer: "Oui, c'est même l'un des meilleurs alliés keto chez Chipotle : ses 230 kcal proviennent majoritairement de bons acides gras et ses 6 g de fibres abaissent sa charge à seulement 2 g de glucides nets par portion.",
      },
    ],
  },

  // Régimes Spéciaux & Allergènes
  {
    id: "sub-vegan",
    slug: "vegan",
    categorySlug: "regimes-speciaux-et-allergenes",
    name: "Vegan",
    description: "100 % végétal : Sofritas, Veggie Bowl, guacamole gratuit, riz, haricots et salsas.",
    intro: "Chez Chipotle, les haricots noirs et pinto sont cuits sans saindoux ni bouillon animal, ce qui rend la quasi-totalité des bases végétales compatibles vegan.",
    image: "/images/hero-bowl.webp",
    imageAlt: "Bol vegan coloré avec haricots noirs, riz citron-coriandre, guacamole et salsas",
    status: "published",
    publishedAt: "2026-01-18",
    updatedAt: "2026-12-15",
    order: 1,
    seo: {
      title: "Chipotle Vegan : Options 100 % Végétales & Guacamole",
      description: "Guide des commandes vegan chez Chipotle : Sofritas, haricots sans lard, salsas, chips et guacamole gratuit dans le Veggie Bowl.",
      noindex: false,
    },
    faq: [
      {
        question: "Les haricots pinto et le riz Chipotle sont-ils vraiment vegan ?",
        answer: "Oui. Depuis plusieurs années, Chipotle prépare ses haricots pinto et noirs sans bacon ni graisse animale, et ses riz blanc et brun à l'huile de son de riz, jus de citron vert et coriandre fraîche.",
      },
      {
        question: "La vinaigrette au miel Chipotle est-elle vegan ?",
        answer: "Non : la Chipotle-Honey Vinaigrette contient du miel. Pour un assaisonnement 100 % vegan, optez pour le guacamole (gratuit sur le Veggie Bowl) et les salsas fraîches.",
      },
    ],
  },
  {
    id: "sub-vegetarien",
    slug: "vegetarien",
    categorySlug: "regimes-speciaux-et-allergenes",
    name: "Végétarien",
    description: "Toutes les options sans viande, incluant fromage, crème aigre, queso blanco et Sofritas.",
    intro: "Profitez de protéines végétales gourmandes avec les Sofritas ou du guacamole inclus gratuitement sur les plats Veggie.",
    image: "/images/chips-guac-sides.webp",
    imageAlt: "Guacamole frais, queso blanco, salsa rouge et chips tortilla végétariens",
    status: "published",
    publishedAt: "2026-01-18",
    updatedAt: "2026-12-15",
    order: 2,
    seo: {
      title: "Menu Végétarien Chipotle : Prix, Protéines & Fromages",
      description: "Sélection des meilleurs bowls et burritos végétariens chez Chipotle : Sofritas, Veggie Bowl avec guac gratuit et queso blanco.",
      noindex: false,
    },
    faq: [
      {
        question: "Le fromage Chipotle contient-il de la présure animale ?",
        answer: "Chipotle indique utiliser des enzymes d'origine végétale (sans présure animale) dans son fromage Monterey Jack et son Queso Blanco, les rendant adaptés à un régime végétarien lacto-ovo.",
      },
      {
        question: "Quelle est la différence de prix entre un Veggie Bowl et un Sofritas Bowl ?",
        answer: "Les deux sont généralement facturés au même tarif de base (~9,85 $ HT en moyenne US), mais le Veggie Bowl inclut le guacamole gratuitement (économie de ~2,95 $), alors que le guacamole reste en supplément sur le Sofritas Bowl.",
      },
    ],
  },
  {
    id: "sub-sans-gluten",
    slug: "sans-gluten",
    categorySlug: "regimes-speciaux-et-allergenes",
    name: "Sans Gluten",
    description: "Tous les bowls, salades, tacos maïs, viandes, salsas et chips sont formulés sans gluten.",
    intro: "Évitez uniquement les tortillas de farine (blé) et précisez votre intolérance au personnel pour limiter les risques de contact croisé.",
    image: "/images/tacos-quesadilla.webp",
    imageAlt: "Tacos au maïs sans gluten accompagnés de salsa verde et guacamole",
    status: "published",
    publishedAt: "2026-01-18",
    updatedAt: "2026-12-15",
    order: 3,
    seo: {
      title: "Chipotle Sans Gluten : Ingrédients Sûrs & Allergènes",
      description: "Liste des ingrédients Chipotle sans gluten (bowls, salades, riz, viandes, chips) et précautions à prendre lors de la commande.",
      noindex: false,
    },
    faq: [
      {
        question: "Quel est le seul ingrédient contenant du gluten chez Chipotle ?",
        answer: "La tortilla de farine de blé (utilisée pour les burritos, les quesadillas et les tacos farine souple) est le seul ingrédient de la carte formulé avec du gluten. Tous les bowls, salades, riz, haricots, viandes, salsas et chips maïs sont sans gluten par recette.",
      },
      {
        question: "Comment limiter la contamination croisée en cas de maladie cœliaque ?",
        answer: "Annoncez clairement votre allergie au gluten dès le début de la file (« gluten allergy ») : les équipiers peuvent changer de gants et prendre les garnitures (notamment le fromage et la salade manipulés à la main) dans des bacs propres en réserve.",
      },
    ],
  },
  {
    id: "sub-halal",
    slug: "halal",
    categorySlug: "regimes-speciaux-et-allergenes",
    name: "Halal (Alternatives)",
    description: "Clarification honnête sur la certification des viandes US et meilleures alternatives végétales.",
    intro: "Transparence essentielle : aux États-Unis, les viandes Chipotle ne sont pas certifiées halal. Ce guide détaille les alternatives savoureuses sans viande ni gélatine animale.",
    image: "/images/hero-bowl.webp",
    imageAlt: "Bol végétarien halal-friendly avec haricots noirs, riz, guacamole et maïs grillé",
    status: "published",
    publishedAt: "2026-01-18",
    updatedAt: "2026-12-15",
    order: 4,
    seo: {
      title: "Chipotle est-il Halal aux États-Unis ? Guide & Options",
      description: "Point clair sur la certification halal chez Chipotle US : ce qui est consommable (Sofritas, Veggie Bowl, haricots, salsas) et les précautions.",
      noindex: false,
    },
    faq: [
      {
        question: "Le poulet ou le bœuf Chipotle sont-ils halal aux États-Unis ?",
        answer: "Non. Aux États-Unis, aucune viande servie chez Chipotle (poulet, steak, barbacoa, carnitas) ne dispose d'une certification halal. Pour respecter un régime halal, orientez-vous vers les Sofritas (tofu biologique braisé) ou le Veggie Bowl.",
      },
      {
        question: "Les haricots et le fromage Chipotle contiennent-ils du porc ou de la présure animale ?",
        answer: "Non : les haricots noirs et pinto sont 100 % végétaux (sans saindoux ni bacon) et le fromage Monterey Jack est fabriqué avec des enzymes végétales. Sur la ligne, les Carnitas (porc) sont cuites séparément, mais vous pouvez demander un changement d'ustensiles ou de gants par précaution.",
      },
    ],
  },
];
