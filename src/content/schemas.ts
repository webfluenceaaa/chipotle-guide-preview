import { z } from "zod";

export const SlugSchema = z
  .string()
  .min(1)
  .max(90)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug invalide (minuscules et tirets uniquement)");

export const IsoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Format de date ISO YYYY-MM-DD requis");

export const PublicationStatusSchema = z.enum(["published", "draft", "archived"]);

export const DietaryTagSchema = z.enum([
  "vegan",
  "vegetarien",
  "sans-gluten",
  "keto",
  "riche-en-proteines",
  "halal-friendly",
  "faible-calorie",
]);

export type DietaryTag = z.infer<typeof DietaryTagSchema>;

export const AllergenSchema = z.enum([
  "gluten",
  "lait",
  "soja",
  "oeuf",
  "sulfites",
]);

export type Allergen = z.infer<typeof AllergenSchema>;

export const FaqItemSchema = z.object({
  question: z.string().min(8),
  answer: z.string().min(15),
});

export type FaqItem = z.infer<typeof FaqItemSchema>;

export const SeoMetaSchema = z.object({
  title: z.string().min(10).max(90),
  description: z.string().min(40).max(200),
  noindex: z.boolean().default(false),
});

export const NutritionSchema = z.object({
  calories: z.number().min(0),
  proteinG: z.number().min(0),
  carbsG: z.number().min(0),
  fatG: z.number().min(0),
  fiberG: z.number().min(0),
  sugarG: z.number().min(0),
  sodiumMg: z.number().min(0),
  servingSize: z.string().min(2),
});

export type NutritionInfo = z.infer<typeof NutritionSchema>;

export const CategorySchema = z.object({
  id: z.string().min(2),
  slug: SlugSchema,
  name: z.string().min(2),
  shortLabel: z.string().min(2),
  description: z.string().min(20),
  intro: z.string().min(30),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(10),
  status: PublicationStatusSchema.default("published"),
  publishedAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
  order: z.number().int().min(1),
  seo: SeoMetaSchema,
  faq: z.array(FaqItemSchema).default([]),
});

export type Category = z.infer<typeof CategorySchema>;

export const SubcategorySchema = z.object({
  id: z.string().min(2),
  slug: SlugSchema,
  categorySlug: SlugSchema,
  name: z.string().min(2),
  description: z.string().min(20),
  intro: z.string().min(30),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(10),
  status: PublicationStatusSchema.default("published"),
  publishedAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
  order: z.number().int().min(1),
  seo: SeoMetaSchema,
  faq: z.array(FaqItemSchema).default([]),
});

export type Subcategory = z.infer<typeof SubcategorySchema>;

export const ProductGroupSchema = z.enum([
  "base",
  "protein",
  "rice",
  "beans",
  "topping",
  "salsa",
  "side",
  "drink",
]);

export type ProductGroup = z.infer<typeof ProductGroupSchema>;

export const ProductItemSchema = z.object({
  id: z.string().min(2),
  slug: SlugSchema,
  name: z.string().min(2),
  englishName: z.string().min(2),
  group: ProductGroupSchema,
  categorySlug: SlugSchema,
  subcategorySlugs: z.array(SlugSchema).min(1),
  /** Base price in USD when ordered as main item (or surcharge for toppings/sides). */
  priceUsd: z.number().min(0),
  /** Optional extra-portion price in USD (e.g. double meat). */
  extraPriceUsd: z.number().min(0).optional(),
  /** True when included free inside an entree (e.g. rice, beans, salsas, cheese). */
  includedInEntree: z.boolean().default(false),
  description: z.string().min(20),
  chefTip: z.string().min(10).optional(),
  nutrition: NutritionSchema,
  dietaryTags: z.array(DietaryTagSchema),
  allergens: z.array(AllergenSchema),
  spiceLevel: z.number().int().min(0).max(3).default(0),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(10),
  featured: z.boolean().default(false),
  status: PublicationStatusSchema.default("published"),
  publishedAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
  seo: SeoMetaSchema,
});

export type ProductItem = z.infer<typeof ProductItemSchema>;

export const ArticleSectionSchema = z.object({
  id: SlugSchema,
  heading: z.string().min(4),
  paragraphs: z.array(z.string().min(15)).min(1),
  bullets: z.array(z.string().min(5)).optional(),
  chefTip: z.string().min(10).optional(),
  comparisonTable: z
    .object({
      caption: z.string().min(4),
      headers: z.array(z.string()).min(2),
      rows: z.array(z.array(z.string())).min(1),
    })
    .optional(),
});

export type ArticleSection = z.infer<typeof ArticleSectionSchema>;

export const ArticleSchema = z.object({
  id: z.string().min(2),
  slug: SlugSchema,
  title: z.string().min(10),
  excerpt: z.string().min(30),
  categorySlug: SlugSchema,
  subcategorySlugs: z.array(SlugSchema).default([]),
  readingTimeMinutes: z.number().int().min(1),
  badge: z.string().min(2).optional(),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(10),
  author: z.string().min(2),
  featured: z.boolean().default(false),
  status: PublicationStatusSchema.default("published"),
  publishedAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
  seo: SeoMetaSchema,
  sections: z.array(ArticleSectionSchema).min(2),
  relatedProductSlugs: z.array(SlugSchema).default([]),
  faq: z.array(FaqItemSchema).default([]),
});

export type Article = z.infer<typeof ArticleSchema>;

export const SecretComboSchema = z.object({
  id: z.string().min(2),
  slug: SlugSchema,
  name: z.string().min(3),
  tagline: z.string().min(10),
  orderScript: z.string().min(15),
  estimatedPriceUsd: z.number().min(0),
  productSlugs: z.array(SlugSchema).min(1),
  nutrition: z.object({
    calories: z.number().min(0),
    proteinG: z.number().min(0),
    carbsG: z.number().min(0),
    fatG: z.number().min(0),
  }),
  dietaryTags: z.array(DietaryTagSchema),
  badge: z.string().min(2),
  savingsTip: z.string().min(10),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(10),
});

export type SecretCombo = z.infer<typeof SecretComboSchema>;

export const StaticPageMetaSchema = z.object({
  id: z.string().min(2),
  path: z.string().startsWith("/"),
  name: z.string().min(2),
  status: PublicationStatusSchema.default("published"),
  publishedAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
  seo: SeoMetaSchema,
  faq: z.array(FaqItemSchema).default([]),
});

export type StaticPageMeta = z.infer<typeof StaticPageMetaSchema>;
