import { z } from "zod";

export const NewsletterSchema = z.object({
  email: z.string().trim().email("Veuillez saisir une adresse email valide.").max(180),
  consent: z.boolean().refine((v) => v === true, {
    message: "Veuillez accepter de recevoir le guide PDF gratuit par email.",
  }),
});

export const ContactSchema = z.object({
  name: z.string().trim().min(2, "Veuillez saisir votre nom (2 caractères min.).").max(80),
  email: z.string().trim().email("Veuillez saisir une adresse email valide.").max(180),
  topic: z.enum(["prix", "nutrition", "menu-secret", "partenariat", "autre"]),
  message: z
    .string()
    .trim()
    .min(15, "Votre message doit contenir au moins 15 caractères.")
    .max(2000, "Votre message est trop long (2 000 caractères max.)."),
});

/**
 * Lightweight in-memory sliding-window rate limiter for public API routes.
 */
const buckets = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    buckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  buckets.set(key, timestamps);
  return true;
}

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return "local";
}
