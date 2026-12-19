"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import { getDictionary } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = getDictionary(locale);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(t.adminLogin.invalid);
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col px-4 py-24">
      <h1 className="font-serif text-3xl">{t.adminLogin.title}</h1>
      <p className="mt-2 text-sm text-muted">{t.adminLogin.desc}</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            {t.adminLogin.email}
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            {t.adminLogin.password}
          </span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>

        {error && <p className="text-sm text-accent">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-foreground py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80 disabled:opacity-40"
        >
          {loading ? t.adminLogin.loading : t.adminLogin.submit}
        </button>
      </form>
    </div>
  );
}
