import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Floating controls pinned to the corner of the viewport, separate from the
 * header navigation.
 */
export function FloatingControls() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border border-line bg-background/90 px-2 py-1.5 shadow-sm backdrop-blur">
      <LanguageToggle />
      <span className="h-4 w-px bg-line" />
      <ThemeToggle />
    </div>
  );
}
