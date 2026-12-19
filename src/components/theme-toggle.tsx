"use client";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-foreground"
    >
      <span className="hidden text-base leading-none dark:inline">☀</span>
      <span className="text-base leading-none dark:hidden">☾</span>
    </button>
  );
}
