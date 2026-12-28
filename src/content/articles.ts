import type { Article } from "./schemas";

export const rawArticles: Article[] = [
  {
    id: "art-double-portion",
    slug: "double-portion-viande-riz-sans-supplement",
    title: "Comment avoir double portion de viande et de riz sans payer le supplément",
    excerpt:
      "Le guide honnête et vérifié des techniques légales (moitié-moitié, extra riz/haricots, bowl + tortilla) pour obtenir des portions généreuses en toute transparence.",
    categorySlug: "menu-secret-et-astuces",
    subcategorySlugs: [],
    readingTimeMinutes: 6,
    badge: "Hack Budget",
    image: "/images/burrito-editorial.webp",
    imageAlt: "Burrito généreusement garni de steak grillé, riz citron-coriandre et haricots",
    author: "Rédaction Chipotle Guide",
    featured: true,
    status: "published",
    publishedAt: "2026-02-02",
    updatedAt: "2026-12-15",
    seo: {
      title: "Plus de Viande & Riz chez Chipotle : Hacks Légaux Vérifiés",
      description:
        "Découvrez la méthode half-and-half pour vos protéines, le double riz/haricots gratuit et les autres astuces légales pour maximiser votre bol Chipotle.",
      noindex: false,
    },
    sections: [
      {
        id: "methode-half-and-half",
        heading: "1. La technique « Half-and-Half » pour les protéines",
        paragraphs: [
          "Lorsque vous demandez « half chicken, half steak » (moitié poulet, moitié steak), l'équipier réalise deux demi-cuillères distinctes. De nombreux clients constatent que ces deux demi-cuillères totalisent naturellement un peu plus qu'une cuillère unique de 4 oz.",
          "Soyons toutefois parfaitement honnêtes : cette méthode n'est pas garantie dans 100 % des restaurants (cela dépend du geste de l'équipier), et si vous mélangez une viande plus chère (steak/barbacoa) avec du poulet, le tarif facturé est généralement celui de la viande la plus chère.",
        ],
        chefTip:
          "Attendez que l'équipier mette la première cuillère complète avant d'annoncer « actually, can I make it half-and-half with barbacoa? » — restez toujours courtois, le résultat ne fonctionne jamais aussi bien qu'avec un sourire !",
      },
      {
        id: "garnitures-gratuites",
        heading: "2. Extra riz, double haricots et fajitas : 100 % gratuits",
        paragraphs: [
          "Contrairement aux protéines supplémentaires, au guacamole et au queso blanco, presque toutes les garnitures de la ligne froide et chaude sont officiellement extensibles sans frais supplémentaires.",
        ],
        bullets: [
          "Riz blanc et riz brun : demandez « both white and brown rice » ou « extra rice » gratuitement.",
          "Haricots noirs et pinto : demander les deux (« both beans ») augmente nettement l'apport en fibres et en protéines végétales (16 g au total au lieu de 8 g) pour 0 $.",
          "Légumes fajitas : demandez « extra fajita veggies » pour doubler le volume de votre bol avec seulement +20 kcal par portion.",
          "Salsas à part : demandez une ou deux salsas supplémentaires dans des coupelles à côté (« on the side ») pour garder vos textures intactes.",
        ],
      },
      {
        id: "bowl-vs-burrito",
        heading: "3. Choisissez toujours un Bowl plutôt qu'un Burrito",
        paragraphs: [
          "Pour le même prix exact en dollars, le Burrito Bowl n'impose aucune limite physique de roulage à la tortilla. Si vous tenez absolument au pain chaud, demandez simplement une tortilla de farine à côté (« side tortilla ») pour environ 0,50 $ : vous repartez avec un burrito maison ET un demi-bol pour le dîner.",
        ],
        comparisonTable: {
          caption: "Comparatif indicatif entre options standards et hacks gratuits",
          headers: ["Option", "Coût supplémentaire", "Calories ajoutées", "Impact volume"],
          rows: [
            ["Double viande officielle", "+3,95 $ à +5,25 $", "+150 à +210 kcal", "Élevé (garanti)"],
            ["Half-and-half viandes", "0 $ (tarif viande max)", "+0 à +40 kcal", "Modéré (variable)"],
            ["Extra riz + double haricots", "0 $ (inclus)", "+170 à +340 kcal", "Très élevé"],
            ["Extra légumes fajitas", "0 $ (inclus)", "+20 kcal", "Élevé"],
            ["Bowl + tortilla à côté", "~0,50 $", "+320 kcal", "Très élevé"],
          ],
        },
      },
      {
        id: "ce-qui-ne-marche-plus",
        heading: "4. Les fausses astuces à oublier",
        paragraphs: [
          "Méfiez-vous des vidéos virales promettant de la double viande gratuite systématique ou de la guacamole cachée : la majorité des restaurants américains appliquent des règles strictes sur les portions facturées en caisse. Restez sur les options officiellement incluses et les vraies promos de l'application Chipotle Rewards.",
        ],
      },
    ],
    relatedProductSlugs: [
      "burrito-bowl",
      "poulet-grille-chicken",
      "steak-grille",
      "haricots-noirs",
      "fajita-veggies",
    ],
    faq: [
      {
        question: "Combien coûte réellement une double portion de poulet chez Chipotle ?",
        answer:
          "En moyenne aux États-Unis, le supplément pour doubler votre portion de poulet (Chicken) coûte 3,95 $ hors taxes et ajoute 32 g de protéines pour 180 kcal.",
      },
      {
        question: "Le fait de demander moitié riz blanc, moitié riz brun est-il facturé ?",
        answer:
          "Non, le panachage des deux riz ainsi que l'ajout d'une portion modérée d'extra riz sont gratuits.",
      },
    ],
  },
  {
    id: "art-comparatif-commande",
    slug: "comparatif-sur-place-app-chipotle-uber-eats",
    title: "Comparatif : Commander sur place vs Application Chipotle vs Uber Eats",
    excerpt:
      "Surcoûts cachés, frais de livraison, taille des portions et points de fidélité : quel canal fait vraiment économiser le plus sur une commande type ?",
    categorySlug: "menu-secret-et-astuces",
    subcategorySlugs: [],
    readingTimeMinutes: 5,
    badge: "Économies",
    image: "/images/chips-guac-sides.webp",
    imageAlt: "Commande Chipotle composée de chips tortilla, guacamole et salsas",
    author: "Rédaction Chipotle Guide",
    featured: true,
    status: "published",
    publishedAt: "2026-02-08",
    updatedAt: "2026-12-15",
    seo: {
      title: "Chipotle Sur Place vs App vs Uber Eats : Comparatif Prix",
      description:
        "Combien payez-vous en plus sur Uber Eats ou DoorDash par rapport au comptoir ? Tableau comparatif complet des prix, frais et portions.",
      noindex: false,
    },
    sections: [
      {
        id: "ecart-de-prix-reel",
        heading: "1. L'écart de prix réel sur une commande type",
        paragraphs: [
          "Pour comparer honnêtement les trois canaux, prenons une commande américaine très classique : 1 Burrito Bowl Chicken + 1 Chips & Guacamole, hors taxes locales.",
          "Sur place, le prix affiché est le tarif de base du restaurant (~14,80 $). Sur les applications tierces (Uber Eats, DoorDash), non seulement les articles sont majorés de 15 à 25 %, mais s'ajoutent aussi frais de service, frais de livraison et pourboire du livreur.",
        ],
        comparisonTable: {
          caption: "Simulation sur 1 Chicken Bowl + 1 Chips & Guac (moyennes US hors taxes)",
          headers: ["Canal", "Prix menu", "Frais & service", "Pourboire conseillé", "Total estimé"],
          rows: [
            ["Sur place (comptoir)", "14,80 $", "0,00 $", "0,00 $", "14,80 $"],
            ["App Chipotle (Click & Collect)", "14,80 $", "0,00 $", "0,00 $", "14,80 $"],
            ["App Chipotle (Livraison)", "17,90 $", "~5,00 $", "~3,00 $", "~25,90 $"],
            ["Uber Eats / DoorDash", "18,40 $", "~6,20 $", "~3,50 $", "~28,10 $"],
          ],
        },
        chefTip:
          "Commander en retrait via l'application officielle Chipotle vous coûte exactement le même prix qu'au comptoir tout en vous faisant éviter la file d'attente et cumuler des points Rewards.",
      },
      {
        id: "portions-et-controle",
        heading: "2. Qualité des portions : comptoir vs commande mobile",
        paragraphs: [
          "En restaurant, vous voyez directement chaque cuillère ajoutée dans votre bol et pouvez demander immédiatement « a little more pico » ou « light sour cream ». Les commandes numériques sont préparées sur une seconde ligne (Digital Make Line) souvent optimisée pour la vitesse.",
        ],
        bullets: [
          "Comptoir : meilleur contrôle visuel des portions et des allergies.",
          "Retrait App Chipotle : gain de temps maximal, accès exclusif aux quesadillas et cumul de points.",
          "Uber Eats / DoorDash : utile uniquement avec un code promotionnel fort (-30 % / livraison gratuite), sinon l'addition peut presque doubler.",
        ],
      },
    ],
    relatedProductSlugs: ["burrito-bowl", "poulet-grille-chicken", "chips-et-guacamole"],
    faq: [
      {
        question: "La Quesadilla Chipotle est-elle disponible au comptoir ?",
        answer:
          "Dans la majorité des restaurants américains, la grande quesadilla adulte est réservée aux commandes numériques (application Chipotle ou site web officiel).",
      },
      {
        question: "Cumule-t-on des points Chipotle Rewards sur Uber Eats ?",
        answer:
          "Non, les commandes passées directement sur Uber Eats ne créditent pas automatiquement vos points Chipotle Rewards. Préférez l'application officielle pour en profiter.",
      },
    ],
  },
  {
    id: "art-top-10-500-kcal",
    slug: "top-10-commandes-moins-500-calories",
    title: "Top 10 des commandes à moins de 500 calories",
    excerpt:
      "Dix combinaisons savoureuses, rassasiantes et riches en protéines à commander chez Chipotle en restant sous la barre des 500 calories.",
    categorySlug: "nutrition-et-calculateur",
    subcategorySlugs: ["perte-de-poids"],
    readingTimeMinutes: 7,
    badge: "Fitness",
    image: "/images/healthy-salad-bowl.webp",
    imageAlt: "Salade légère sous 500 calories au bœuf barbacoa, poivrons grillés et guacamole",
    author: "Rédaction Chipotle Guide",
    featured: true,
    status: "published",
    publishedAt: "2026-02-14",
    updatedAt: "2026-12-15",
    seo: {
      title: "Top 10 Commandes Chipotle à Moins de 500 Calories",
      description:
        "10 idées de bowls, salades et tacos Chipotle sous 500 kcal avec calcul exact des protéines, glucides et lipides pour réussir votre déficit calorique.",
      noindex: false,
    },
    sections: [
      {
        id: "regle-dor-500-kcal",
        heading: "La règle d'or pour rester sous 500 calories",
        paragraphs: [
          "Chez Chipotle, trois ingrédients concentrent la majorité des calories « silencieuses » : la tortilla de burrito (320 kcal), la portion standard de riz (210 kcal) et les chips tortilla (540 kcal). En les remplaçant par une base Supergreens, une protéine grillée et des légumes fajitas à volonté, vous gardez un repas copieux et riche en protéines.",
        ],
        chefTip:
          "Gardez votre vinaigrette au miel hors du bol ! Un seul petit pot de Chipotle-Honey Vinaigrette ajoute 220 kcal et 20 g de lipides.",
      },
      {
        id: "tableau-top-10",
        heading: "Les 10 meilleures commandes vérifiées (< 500 kcal)",
        paragraphs: [
          "Voici dix formules prêtes à commander (et facilement ajustables dans notre calculateur de calories interactif) :",
        ],
        comparisonTable: {
          caption: "Top 10 des repas Chipotle sous 500 calories (valeurs estimées)",
          headers: ["#", "Commande", "Calories", "Protéines", "Prix moy."],
          rows: [
            ["1", "Salade Chicken + Fajitas + Pico + Salsa Verde", "235 kcal", "34 g", "9,85 $"],
            ["2", "Salade Steak + Fajitas + Haricots noirs + Red Salsa", "345 kcal", "31 g", "11,45 $"],
            ["3", "Salade Barbacoa + Haricots pinto + Corn Salsa", "405 kcal", "36 g", "11,45 $"],
            ["4", "Lifestyle Bowl Double Chicken + Supergreens + Pico", "420 kcal", "66 g", "13,80 $"],
            ["5", "Bowl Chicken + Demi-riz brun + Fajitas + Fromage", "430 kcal", "41 g", "9,85 $"],
            ["6", "3 Tacos maïs souple Chicken + Pico + Laitue", "455 kcal", "35 g", "9,85 $"],
            ["7", "Bowl Sofritas + Haricots noirs + Fajitas + Pico + Guac", "495 kcal", "19 g", "12,80 $"],
            ["8", "Salade Steak + Guacamole + Salsa Verde + Laitue", "440 kcal", "25 g", "14,40 $"],
            ["9", "Bowl Barbacoa + Demi-riz blanc + Haricots noirs + Red Salsa", "460 kcal", "35 g", "11,45 $"],
            ["10", "Veggie Salad + Haricots noirs + Pinto + Fajitas + Guac", "495 kcal", "19 g", "9,85 $"],
          ],
        },
      },
      {
        id: "booster-la-satiete",
        heading: "Comment rester rassasié jusqu'au dîner",
        paragraphs: [
          "Privilégiez la combinaison fibres + protéines : les haricots noirs ou pinto (7 à 8 g de fibres par portion) ralentissent la digestion, tandis que le poulet ou la barbacoa apportent 24 à 32 g de protéines complètes. Ajoutez systématiquement les salsas fraîches (Pico de Gallo ou Verde) qui donnent du goût sans sucre ajouté.",
        ],
      },
    ],
    relatedProductSlugs: [
      "lifestyle-bowl",
      "poulet-grille-chicken",
      "barbacoa-boeuf-effiloche",
      "fajita-veggies",
      "tomatillo-green-chili-salsa",
    ],
    faq: [
      {
        question: "Quelle est la commande la moins calorique riche en protéines chez Chipotle ?",
        answer:
          "Une salade Supergreens/romaine avec Chicken, légumes fajitas et salsa tomatillo verte totalise seulement 230 kcal pour 34 g de protéines.",
      },
      {
        question: "Les salsas Chipotle contiennent-elles beaucoup de sucre ?",
        answer:
          "Non, les salsas tomate, verte et rouge contiennent entre 0 et 2 g de sucre. Seule la salsa au maïs rôti est légèrement plus glucidique (16 g de glucides, 4 g de sucre).",
      },
    ],
  },
  {
    id: "art-copycat-poulet-riz",
    slug: "reproduire-poulet-marine-riz-citron-coriandre",
    title: "Comment reproduire le poulet mariné et le riz citron-coriandre à la maison",
    excerpt:
      "La recette copycat testée pour obtenir les marques de grill fumées du poulet adobo et la légèreté parfumée du riz blanc citron-coriandre pour vos meal-preps.",
    categorySlug: "recettes-maison",
    subcategorySlugs: [],
    readingTimeMinutes: 8,
    badge: "Recette Copycat",
    image: "/images/copycat-cooking.webp",
    imageAlt: "Poulet mariné adobo grillé, riz blanc citron-coriandre, avocats et épices sur marbre clair",
    author: "Rédaction Chipotle Guide",
    featured: true,
    status: "published",
    publishedAt: "2026-02-20",
    updatedAt: "2026-12-15",
    seo: {
      title: "Recette Poulet Chipotle & Riz Citron-Coriandre Maison",
      description:
        "Apprenez à reproduire le poulet grillé chipotle-adobo et le riz citron-coriandre à la maison : ingrédients exacts, marinade, cuisson et macros.",
      noindex: false,
    },
    sections: [
      {
        id: "ingredients-poulet",
        heading: "1. Ingrédients pour le poulet mariné façon Chipotle (4 portions)",
        paragraphs: [
          "Le secret réside dans le choix de la viande : utilisez impérativement des hauts de cuisse de poulet désossés et sans peau (chicken thighs), bien plus juteux que les blancs après une cuisson à haute température.",
        ],
        bullets: [
          "700 g de hauts de cuisse de poulet désossés, sans peau",
          "2 à 3 piments chipotle en sauce adobo (+ 2 c. à s. de sauce adobo)",
          "3 gousses d'ail, 1/2 oignon rouge moyen",
          "1,5 c. à c. de cumin moulu, 1 c. à c. d'origan mexicain séché",
          "2 c. à s. d'huile d'olive ou de tournesol, 1 c. à s. de vinaigre de cidre, sel et poivre",
        ],
      },
      {
        id: "etapes-cuisson-poulet",
        heading: "2. Marinade et saisie à haute température",
        paragraphs: [
          "Mixez tous les ingrédients de la marinade jusqu'à obtenir une pâte lisse d'un rouge profond. Enrobez le poulet et laissez reposer au réfrigérateur entre 2 heures et toute une nuit.",
          "Saisissez les morceaux sur une poêle en fonte très chaude ou au barbecue (5 à 6 minutes de chaque côté) pour obtenir la caramélisation fumée typique. Laissez reposer 5 minutes sous papier alu avant de couper en dés de 2 cm.",
        ],
        chefTip:
          "Ne jetez pas le jus de repos sur la planche : versez-le directement sur les dés de poulet découpés pour préserver tout le moelleux !",
      },
      {
        id: "riz-citron-coriandre",
        heading: "3. Le vrai riz blanc citron-coriandre",
        paragraphs: [
          "Rincez soigneusement 250 g de riz long grain (type basmati ou jasmin ferme) jusqu'à ce que l'eau soit claire afin d'éliminer l'excès d'amidon.",
          "Faites cuire le riz dans 450 ml d'eau avec 1 feuille de laurier et 1 c. à s. d'huile neutre. Dès la cuisson terminée et la vapeur évaporée, retirez le laurier puis incorporez 3 c. à s. de jus de citron vert frais, 1 petit bouquet de coriandre finement ciselée et 1 c. à c. de sel fin.",
        ],
        comparisonTable: {
          caption: "Coût estimé par bol complet : Restaurant US vs Maison",
          headers: ["Poste", "Restaurant US", "Version Maison (4 bols)"],
          rows: [
            ["Poulet grillé mariné", "Inclus", "~1,85 $ / bol"],
            ["Riz citron-coriandre", "Inclus", "~0,35 $ / bol"],
            ["Haricots noirs + salsa + guacamole", "~12,80 $ total", "~1,40 $ / bol"],
            ["Total par repas complet", "~12,80 $ (+ taxe)", "~3,60 $ / bol"],
          ],
        },
      },
    ],
    relatedProductSlugs: [
      "poulet-grille-chicken",
      "riz-blanc-citron-coriandre",
      "haricots-noirs",
      "guacamole",
    ],
    faq: [
      {
        question: "Par quoi remplacer les piments chipotle en boîte si je n'en trouve pas ?",
        answer:
          "Utilisez 1 c. à s. de paprika fumé (pimentón de la vera), 1/2 c. à c. de piment de Cayenne doux et 1 c. à s. de concentré de tomates avec un trait de vinaigre de cidre.",
      },
      {
        question: "Combien de temps se conserve ce meal-prep au réfrigérateur ?",
        answer:
          "Jusqu'à 4 jours dans des boîtes hermétiques. Conservez les salsas froides et le guacamole séparément avant de réchauffer le poulet et le riz.",
      },
    ],
  },
  {
    id: "art-chipotle-rewards",
    slug: "guide-programme-fidelite-chipotle-rewards",
    title: "Guide du programme de fidélité Chipotle Rewards",
    excerpt:
      "Comment accumuler des points plus vite, éviter les pièges d'expiration et utiliser vos récompenses sur les éléments les plus rentables du menu.",
    categorySlug: "menu-secret-et-astuces",
    subcategorySlugs: [],
    readingTimeMinutes: 5,
    badge: "Fidélité",
    image: "/images/tacos-quesadilla.webp",
    imageAlt: "Assortiment de tacos et quesadilla Chipotle à obtenir avec Chipotle Rewards",
    author: "Rédaction Chipotle Guide",
    featured: false,
    status: "published",
    publishedAt: "2026-02-26",
    updatedAt: "2026-12-15",
    seo: {
      title: "Chipotle Rewards : Guide Points, Récompenses & Astuces",
      description:
        "Maîtrisez le programme Chipotle Rewards : barème des points (10 pts/dollar), récompenses les plus rentables, guac gratuit d'inscription et expiration.",
      noindex: false,
    },
    sections: [
      {
        id: "fonctionnement-points",
        heading: "1. Comment fonctionne le cumul des points",
        paragraphs: [
          "L'inscription gratuite à Chipotle Rewards rapporte généralement une portion de chips & guacamole ou un bonus de bienvenue après le premier achat éligible. Ensuite, vous gagnez 10 points par dollar dépensé (commandes en restaurant en scannant votre QR code ou via l'application officielle).",
        ],
        bullets: [
          "Bonus anniversaire : un avantage gratuit offert pendant votre mois d'anniversaire si un achat a été réalisé dans l'année.",
          "Défis « Extras » : l'application propose régulièrement des badges thématiques (+50 à +250 points) sur des achats ciblés.",
          "Expiration : les points expirent après 6 mois sans activité d'achat éligible sur votre compte.",
        ],
      },
      {
        id: "meilleure-utilisation",
        heading: "2. Quelle récompense choisir pour maximiser la valeur ?",
        paragraphs: [
          "Toutes les récompenses n'offrent pas le même retour sur dépense. Échanger des points contre un plat principal (steak ou barbacoa) ou du guacamole rapporte souvent nettement plus par point qu'une simple boisson.",
        ],
        chefTip:
          "Un steak ou barbacoa entree gratuit coûte le même nombre de points qu'un chicken bowl dans le barème standard : utilisez donc vos récompenses sur les protéines les plus chères ou avec guacamole inclus !",
      },
      {
        id: "astuce-ticket-oublie",
        heading: "3. Vous avez oublié de scanner votre code en caisse ?",
        paragraphs: [
          "Conservez votre ticket de caisse papier ! L'application Chipotle propose une rubrique « Forgot to scan? » permettant de saisir le code du reçu jusqu'à 30 jours après l'achat afin de récupérer manuellement vos points.",
        ],
      },
    ],
    relatedProductSlugs: ["steak-grille", "barbacoa-boeuf-effiloche", "guacamole", "chips-et-guacamole"],
    faq: [
      {
        question: "Puis-je cumuler des points sur un achat de carte cadeau ?",
        answer:
          "Non, l'achat d'une carte cadeau ne rapporte pas de points ; en revanche, vous gagnez des points lorsque vous dépensez le solde de la carte cadeau lors d'un repas.",
      },
      {
        question: "Le programme Chipotle Rewards est-il valable partout ?",
        answer:
          "Le programme décrit ici concerne les restaurants Chipotle participants aux États-Unis (et versions locales selon pays éligibles).",
      },
    ],
  },
];
