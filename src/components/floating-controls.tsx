"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/components/providers";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

function GearIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
}

type Theme = "dark" | "light";

function OptionButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 rounded-md px-3 py-1.5 text-xs uppercase tracking-widest transition-colors ${
        active
          ? "bg-foreground text-background"
          : "text-muted hover:bg-line/50 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

export function FloatingControls() {
  const locale = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  function toggleOpen() {
    const next = !open;
    setOpen(next);
    if (next) {
      setTheme(
        document.documentElement.classList.contains("dark") ? "dark" : "light",
      );
    }
  }

  function applyTheme(value: Theme) {
    document.documentElement.classList.toggle("dark", value === "dark");
    localStorage.setItem("theme", value);
    setTheme(value);
  }

  function applyLocale(value: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${value};path=/;max-age=31536000;samesite=lax`;
    router.refresh();
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <>
          <div className="fixed inset-0" onClick={() => setOpen(false)} />
          <div className="relative w-48 rounded-xl border border-line bg-background p-3 shadow-lg">
            <p className="text-[10px] uppercase tracking-widest text-muted">
              Theme
            </p>
            <div className="mt-1 flex gap-1">
              <OptionButton
                active={theme === "dark"}
                onClick={() => applyTheme("dark")}
              >
                Dark
              </OptionButton>
              <OptionButton
                active={theme === "light"}
                onClick={() => applyTheme("light")}
              >
                Light
              </OptionButton>
            </div>

            <p className="mt-3 text-[10px] uppercase tracking-widest text-muted">
              Language
            </p>
            <div className="mt-1 flex gap-1">
              <OptionButton
                active={locale === "id"}
                onClick={() => applyLocale("id")}
              >
                ID
              </OptionButton>
              <OptionButton
                active={locale === "en"}
                onClick={() => applyLocale("en")}
              >
                EN
              </OptionButton>
            </div>
          </div>
        </>
      )}

      <button
        onClick={toggleOpen}
        aria-label="Pengaturan tampilan"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-background/90 text-muted shadow-md backdrop-blur transition-colors hover:text-foreground"
      >
        <GearIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
