"use client";

import { useState } from "react";
import { useLocale } from "@/components/providers";
import { getDictionary } from "@/lib/i18n";

export function ContactForm({ whatsapp }: { whatsapp: string | null }) {
  const locale = useLocale();
  const t = getDictionary(locale);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const wa = whatsapp?.replace(/\D/g, "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!wa) return;
    const text = encodeURIComponent(`Halo, saya ${name}. ${message}`);
    window.open(`https://wa.me/${wa}?text=${text}`, "_blank");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          {t.about.name}
        </span>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          {t.about.message}
        </span>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <button
        type="submit"
        disabled={!wa}
        className="w-full bg-foreground py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t.about.send}
      </button>

      {!wa && <p className="text-xs text-muted">{t.about.noWa}</p>}
    </form>
  );
}
