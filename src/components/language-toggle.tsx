"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "@/components/providers";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();

  function toggle() {
    const next: Locale = locale === "id" ? "en" : "id";
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
    router.refresh();
  }

  return (
    <button
      onClick={toggle}
      aria-label="Switch language"
      className="text-sm uppercase tracking-widest text-muted transition-colors hover:text-foreground"
    >
      <span className={locale === "id" ? "text-foreground" : "opacity-40"}>
        ID
      </span>
      <span className="mx-1 opacity-40">/</span>
      <span className={locale === "en" ? "text-foreground" : "opacity-40"}>
        EN
      </span>
    </button>
  );
}
