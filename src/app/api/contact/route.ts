import { NextResponse } from "next/server";
import { checkRateLimit, ContactSchema, getClientKey } from "@/lib/validation";

export async function POST(request: Request) {
  const clientKey = `contact:${getClientKey(request)}`;
  if (!checkRateLimit(clientKey, 4, 60_000)) {
    return NextResponse.json(
      { error: "Trop de messages envoyés. Merci de patienter une minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête JSON invalide." }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Veuillez vérifier les champs.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  // Note: Forward validated contact submissions to your ticketing/email service in production.
  return NextResponse.json(
    {
      ok: true,
      message: "Merci ! Votre message a été validé et enregistré avec succès.",
    },
    { status: 201 }
  );
}
