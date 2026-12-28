import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { toAbsoluteUrl } from "@/config/routes";
import type { Article, FaqItem, ProductItem } from "@/content/schemas";
import type { BreadcrumbItem } from "@/content/registry";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noindex = false,
  image = "/images/hero-bowl.webp",
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const canonicalUrl = toAbsoluteUrl(path);
  const absoluteImage = image.startsWith("http") ? image : `${siteConfig.url}${image}`;
  const cleanTitle = title.trim();
  const hasBrand = cleanTitle.toLowerCase().includes(siteConfig.name.toLowerCase());
  const useAbsoluteTitle = hasBrand || cleanTitle.length > 48;

  return {
    title: useAbsoluteTitle ? { absolute: cleanTitle } : cleanTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: cleanTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [
        {
          url: absoluteImage,
          alt: cleanTitle,
        },
      ],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: [absoluteImage],
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "fr",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.disclaimer,
    email: siteConfig.contactEmail,
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: toAbsoluteUrl(item.href),
    })),
  };
}

export function buildFaqJsonLd(faq: FaqItem[]) {
  if (!faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCollectionPageJsonLd({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: toAbsoluteUrl(path),
    inLanguage: "fr",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: toAbsoluteUrl(item.path),
      })),
    },
  };
}

export function buildWebApplicationJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: toAbsoluteUrl(path),
    applicationCategory: "HealthApplication",
    operatingSystem: "All",
    inLanguage: "fr",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function buildWebPageJsonLd({
  type = "WebPage",
  name,
  description,
  path,
  updatedAt,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage";
  name: string;
  description: string;
  path: string;
  updatedAt?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: toAbsoluteUrl(path),
    inLanguage: "fr",
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function buildArticleJsonLd(article: Article, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [`${siteConfig.url}${article.image}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "fr",
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": toAbsoluteUrl(path),
    },
  };
}

/**
 * Generates MenuItem + NutritionInformation Schema.org strictly grounded in
 * visible product data — never invents ratings, reviews, or availability claims.
 */
export function buildMenuItemJsonLd(product: ProductItem, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: product.name,
    alternateName: product.englishName,
    description: product.description,
    url: toAbsoluteUrl(path),
    image: `${siteConfig.url}${product.image}`,
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: product.nutrition.servingSize,
      calories: `${product.nutrition.calories} calories`,
      proteinContent: `${product.nutrition.proteinG} g`,
      carbohydrateContent: `${product.nutrition.carbsG} g`,
      fatContent: `${product.nutrition.fatG} g`,
      fiberContent: `${product.nutrition.fiberG} g`,
      sugarContent: `${product.nutrition.sugarG} g`,
      sodiumContent: `${product.nutrition.sodiumMg} mg`,
    },
    ...(product.priceUsd > 0
      ? {
          offers: {
            "@type": "Offer",
            price: product.priceUsd.toFixed(2),
            priceCurrency: siteConfig.currency,
          },
        }
      : {}),
  };
}

/**
 * Builds factual, product-specific FAQs grounded exclusively in verified
 * nutrition, pricing, and allergen fields displayed on the product page.
 */
export function buildProductFaq(product: ProductItem): FaqItem[] {
  const netCarbs = Math.max(0, product.nutrition.carbsG - product.nutrition.fiberG);
  const priceText = product.includedInEntree
    ? `${product.name} est inclus sans supplément dans un bowl, burrito, salade ou lot de tacos Chipotle aux États-Unis.`
    : product.extraPriceUsd
      ? `Le prix indicatif moyen aux États-Unis pour ${product.name} est de ${product.priceUsd
          .toFixed(2)
          .replace(".", ",")} $ HT (hors taxes locales), avec un supplément double portion d'environ ${product.extraPriceUsd
          .toFixed(2)
          .replace(".", ",")} $.`
      : `Le prix moyen constaté aux États-Unis pour ${product.name} est d'environ ${product.priceUsd
          .toFixed(2)
          .replace(".", ",")} $ HT (hors taxes locales, variable selon la ville et le restaurant).`;

  const isGlutenFree = product.dietaryTags.includes("sans-gluten");
  const isVegan = product.dietaryTags.includes("vegan");
  const isKeto = product.dietaryTags.includes("keto");

  const dietaryAnswerParts: string[] = [];
  if (isGlutenFree) {
    dietaryAnswerParts.push("formulé sans gluten (attention toutefois au risque de contact croisé sur la ligne)");
  } else {
    dietaryAnswerParts.push("contient du gluten (blé) et ne convient pas à un régime sans gluten");
  }
  if (isVegan) {
    dietaryAnswerParts.push("100 % compatible vegan et végétarien");
  } else if (product.dietaryTags.includes("vegetarien")) {
    dietaryAnswerParts.push("compatible végétarien mais pas vegan");
  }
  if (isKeto) {
    dietaryAnswerParts.push(`adapté à une approche keto/low-carb avec ${netCarbs} g de glucides nets`);
  }

  return [
    {
      question: `Combien de calories et de protéines contient ${product.name} chez Chipotle ?`,
      answer: `Une portion standard (${product.nutrition.servingSize}) de ${product.name} (${product.englishName}) apporte ${product.nutrition.calories} kcal, ${product.nutrition.proteinG} g de protéines, ${product.nutrition.carbsG} g de glucides (${netCarbs} g de glucides nets grâce à ${product.nutrition.fiberG} g de fibres), ${product.nutrition.fatG} g de lipides et ${product.nutrition.sodiumMg} mg de sodium.`,
    },
    {
      question: `Quel est le prix de ${product.name} aux États-Unis ?`,
      answer: priceText,
    },
    {
      question: `${product.name} convient-il aux régimes sans gluten, vegan ou keto ?`,
      answer: `${product.name} est ${dietaryAnswerParts.join(" ; ")}. ${
        product.allergens.length > 0
          ? `Allergène(s) signalé(s) : ${product.allergens.join(", ")}.`
          : "Aucun allergène majeur listé dans sa recette de base (hors contamination croisée en cuisine)."
      }`,
    },
  ];
}
