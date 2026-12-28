import type { StaticPageMeta } from "./schemas";

export const rawStaticPages: StaticPageMeta[] = [
  {
    id: "page-home",
    path: "/",
    name: "Accueil",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    seo: {
      title: "Chipotle Guide — Prix US ($), Calculateur de Calories & Hacks",
      description:
        "Guide indépendant du menu Chipotle aux États-Unis : calculateur interactif de calories et macros, grille des prix en dollars ($), menu secret et régimes.",
      noindex: false,
    },
    faq: [
      {
        question: "Ce site est-il le site officiel de Chipotle Mexican Grill ?",
        answer:
          "Non. Chipotle Guide est un média indépendant non affilié, non sponsorisé et non approuvé par Chipotle Mexican Grill. Les prix en USD et valeurs nutritionnelles sont fournis à titre indicatif.",
      },
      {
        question: "Comment calculer précisément les calories de mon bol Chipotle ?",
        answer:
          "Utilisez notre calculateur interactif gratuit : sélectionnez votre base (Bowl, Burrito ou Salade), votre protéine, vos garnitures et salsas pour voir instantanément les calories, protéines, glucides, lipides et le prix moyen estimé en dollars ($).",
      },
      {
        question: "Les prix affichés incluent-ils les taxes américaines ?",
        answer:
          "Non. Aux États-Unis, la sales tax varie selon l'État et la ville (entre 0 % et plus de 10 %) et est ajoutée au passage en caisse. Nos tarifs sont des moyennes nationales hors taxes.",
      },
    ],
  },
  {
    id: "page-calculator",
    path: "/calculateur-calories",
    name: "Calculateur de Calories et Macros",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    seo: {
      title: "Calculateur de Calories Chipotle — Macros, Protéines & Prix",
      description:
        "Composez votre burrito, bowl ou salade Chipotle en direct : jauges de calories, protéines, glucides, lipides, allergènes et estimation du prix en dollars ($).",
      noindex: false,
    },
    faq: [
      {
        question: "Comment fonctionne l'option moitié-moitié (half-and-half) dans le calculateur ?",
        answer:
          "Activez l'option « Double portion » ou combinez deux protéines pour visualiser instantanément l'impact exact sur les calories, les protéines et le supplément tarifaire moyen.",
      },
      {
        question: "Puis-je copier ma commande pour la montrer en caisse ?",
        answer:
          "Oui ! Un bouton « Copier ma commande » génère un résumé clair en anglais et français avec le détail de vos portions et le total calorique.",
      },
    ],
  },
  {
    id: "page-prices",
    path: "/prix",
    name: "Grille Complète des Prix US",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-15",
    seo: {
      title: "Prix Chipotle US ($) 2026 — Tableau Comparatif & Calories",
      description:
        "Consultez et triez la grille complète des prix Chipotle aux États-Unis en dollars ($) par prix, calories ou grammes de protéines. Mise à jour vérifiée.",
      noindex: false,
    },
    faq: [
      {
        question: "Quelle est l'option la moins chère chez Chipotle ?",
        answer:
          "Le Chicken (poulet grillé) et les Sofritas (tofu braisé) figurent parmi les plats principaux les plus abordables (~9,85 $ en moyenne US hors taxes). Le Veggie Bowl offre également le guacamole inclus gratuitement.",
      },
      {
        question: "Combien coûte la double viande chez Chipotle ?",
        answer:
          "Comptez en moyenne entre 3,95 $ (poulet / sofritas) et 5,25 $ (steak / barbacoa) en supplément pour une seconde portion complète de 4 oz.",
      },
    ],
  },
  {
    id: "page-secret-menu",
    path: "/menu-secret",
    name: "Le Guide Ultime du Menu Secret",
    status: "published",
    publishedAt: "2026-01-15",
    updatedAt: "2026-12-15",
    seo: {
      title: "Menu Secret Chipotle — Combinaisons, Scripts & Prix US",
      description:
        "Découvrez les meilleures commandes du menu secret Chipotle (Quesarito, Double-Protein Hack, Nachos maison, Keto Bowl) avec script exact à dire en caisse.",
      noindex: false,
    },
    faq: [
      {
        question: "Les commandes du menu secret coûtent-elles plus cher ?",
        answer:
          "Pas toujours ! Des astuces comme les Nachos maison (bowl + chips à côté) ou le Burrito Bowl + tortilla à part permettent d'obtenir un meilleur volume pour le même tarif ou quelques cents de plus.",
      },
    ],
  },
  {
    id: "page-about",
    path: "/a-propos",
    name: "À propos & Méthodologie",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-28",
    seo: {
      title: "À propos & Méthodologie",
      description:
        "Découvrez comment nous compilons les valeurs nutritionnelles, les moyennes tarifaires américaines et nos engagements d'indépendance éditoriale.",
      noindex: false,
    },
    faq: [],
  },
  {
    id: "page-legal",
    path: "/mentions-legales",
    name: "Mentions légales & Avertissements",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-28",
    seo: {
      title: "Mentions légales & Avertissements",
      description:
        "Mentions légales, éditeur, propriété intellectuelle, clause de non-affiliation avec Chipotle Mexican Grill et avertissements sur les prix et allergènes.",
      noindex: false,
    },
    faq: [],
  },
  {
    id: "page-terms",
    path: "/conditions-generales-utilisation",
    name: "Conditions générales d'utilisation",
    status: "published",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    seo: {
      title: "Conditions générales d'utilisation (CGU)",
      description:
        "Conditions d'accès et d'utilisation de Chipotle Guide : portée informative des prix et macros, usage loyal des outils interactifs et propriété intellectuelle.",
      noindex: false,
    },
    faq: [],
  },
  {
    id: "page-privacy",
    path: "/politique-de-confidentialite",
    name: "Politique de confidentialité",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-28",
    seo: {
      title: "Politique de confidentialité & RGPD",
      description:
        "Protection de vos données personnelles sur Chipotle Guide : calculateur local sans suivi, traitement des formulaires, sécurité et exercice de vos droits RGPD.",
      noindex: false,
    },
    faq: [],
  },
  {
    id: "page-cookies",
    path: "/politique-de-cookies",
    name: "Politique relative aux cookies",
    status: "published",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    seo: {
      title: "Politique relative aux cookies & traceurs",
      description:
        "Transparence sur l'usage des cookies et traceurs sur Chipotle Guide : zéro cookie publicitaire, polices auto-hébergées et gestion de vos préférences navigateur.",
      noindex: false,
    },
    faq: [],
  },
  {
    id: "page-contact",
    path: "/contact",
    name: "Contact",
    status: "published",
    publishedAt: "2026-01-10",
    updatedAt: "2026-12-28",
    seo: {
      title: "Contactez la rédaction",
      description:
        "Signalez une mise à jour de prix US, une correction nutritionnelle ou allergène, proposez une astuce du menu secret ou exercez vos droits RGPD.",
      noindex: false,
    },
    faq: [],
  },
];
