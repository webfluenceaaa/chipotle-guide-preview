import { NextResponse } from "next/server";
import { checkRateLimit, getClientKey, NewsletterSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const clientKey = `newsletter:${getClientKey(request)}`;
  if (!checkRateLimit(clientKey, 5, 60_000)) {
    return NextResponse.json(
      { error: "Trop de tentatives. Veuillez réessayer dans une minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête JSON invalide." }, { status: 400 });
  }

  const parsed = NewsletterSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Données invalides.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  // Note: Connect your email provider (Resend, Brevo, ConvertKit) via env var in production.
  return NextResponse.json(
    {
      ok: true,
      message:
        "Votre adresse a bien été validée. Connectez un fournisseur email en production pour envoyer automatiquement le PDF.",
    },
    { status: 201 }
  );
}
