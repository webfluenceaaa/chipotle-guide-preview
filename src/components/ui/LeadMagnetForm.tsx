"use client";

import { useState, type FormEvent } from "react";
import { FileDown, CheckCircle2, AlertCircle } from "lucide-react";

export function LeadMagnetForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      if (!email.includes("@") || !consent) {
        setStatus("error");
        setMessage("Veuillez saisir un email valide et cocher la case d'accord.");
        return;
      }
      setStatus("success");
      setMessage(
        "Aperçu statique GitHub Pages : demande validée ! En production serveur, le PDF est envoyé par email."
      );
      setEmail("");
      return;
    }

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Une erreur est survenue. Vérifiez votre adresse email.");
        return;
      }
      setStatus("success");
      setMessage(
        data.message || "Merci ! Votre demande a bien été enregistrée (mode démonstration)."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Impossible de joindre le serveur pour le moment.");
    }
  }

  return (
    <section
      aria-labelledby="lead-magnet-heading"
      className="rounded-[12px] border border-accent/50 bg-accent-soft p-6 sm:p-8 lg:p-10 shadow-sm"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-bold text-primary border border-border">
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guide PDF Gratuit</span>
          </div>
          <h2
            id="lead-magnet-heading"
            className="text-xl sm:text-2xl font-extrabold text-ink"
          >
            Téléchargez notre PDF gratuit : Les 15 meilleures commandes secrètes et fitness chez
            Chipotle
          </h2>
          <p className="text-sm sm:text-base text-ink-muted">
            Scripts exacts à dire en caisse, macros détaillées, versions sous 500 kcal et astuces
            budget prêtes à consulter sur votre téléphone.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-5 min-w-0 space-y-3" noValidate>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
            <label htmlFor="lead-email" className="sr-only">
              Adresse email
            </label>
            <input
              id="lead-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              className="min-h-[46px] min-w-0 w-full sm:w-auto sm:min-w-[180px] sm:flex-1 rounded-[10px] border border-border bg-surface px-4 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="min-h-[46px] w-full sm:w-auto shrink-0 rounded-[10px] bg-primary px-5 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-60 transition-colors cursor-pointer"
            >
              {status === "loading" ? "Envoi…" : "Recevoir le PDF"}
            </button>
          </div>
          <label className="flex items-start gap-2 text-xs text-ink-muted cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-primary"
            />
            <span>J&apos;accepte de recevoir ce guide PDF gratuit (sans spam, désinscription en 1 clic).</span>
          </label>
          {status === "success" && (
            <p role="status" className="flex items-center gap-2 text-xs font-semibold text-secondary">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{message}</span>
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="flex items-center gap-2 text-xs font-semibold text-primary">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{message}</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
