"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("prix");
  const [messageText, setMessageText] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      if (name.trim().length < 2 || !email.includes("@") || messageText.trim().length < 10) {
        setStatus("error");
        setFeedback("Merci de renseigner votre nom, un email valide et un message (10 car. min).");
        return;
      }
      setStatus("success");
      setFeedback(
        "Aperçu statique GitHub Pages : formulaire validé ! En production serveur, ce message est transmis à la rédaction."
      );
      setName("");
      setEmail("");
      setMessageText("");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message: messageText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Veuillez vérifier les champs du formulaire.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Message bien reçu ! Merci pour votre contribution.");
      setName("");
      setEmail("");
      setMessageText("");
    } catch {
      setStatus("error");
      setFeedback("Erreur réseau temporaire. Réessayez dans quelques instants.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="editorial-card p-6 sm:p-8 space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-sm font-semibold text-ink">
            Nom / Prénom
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Martin"
            className="min-h-[44px] w-full rounded-[10px] border border-border bg-bg px-3.5 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-sm font-semibold text-ink">
            Adresse email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@exemple.com"
            className="min-h-[44px] w-full rounded-[10px] border border-border bg-bg px-3.5 text-sm text-ink focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-topic" className="text-sm font-semibold text-ink">
          Objet
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="min-h-[44px] w-full rounded-[10px] border border-border bg-bg px-3.5 text-sm text-ink focus:border-primary focus:outline-none"
        >
          <option value="prix">Signaler un prix US mis à jour</option>
          <option value="nutrition">Corriger une valeur nutritionnelle</option>
          <option value="menu-secret">Proposer une astuce du menu secret</option>
          <option value="partenariat">Question éditoriale / presse</option>
          <option value="autre">Autre demande</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Précisez la ville américaine, le plat concerné ou votre suggestion…"
          className="w-full rounded-[10px] border border-border bg-bg p-3.5 text-sm text-ink focus:border-primary focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-primary px-6 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{status === "loading" ? "Envoi…" : "Envoyer le message"}</span>
      </button>

      {status === "success" && (
        <p role="status" className="flex items-center gap-2 text-sm font-semibold text-secondary">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="flex items-center gap-2 text-sm font-semibold text-primary">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </p>
      )}
    </form>
  );
}
