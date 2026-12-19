import { dictionaries, type Dictionary } from "./dictionaries";

export type Locale = "id" | "en";

export const LOCALES: Locale[] = ["id", "en"];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/**
 * Category names live in the database (single-language). Known slugs get a
 * localized label; unknown ones fall back to the stored name.
 */
const CATEGORY_NAMES_EN: Record<string, string> = {
  atasan: "Tops",
  bawahan: "Bottoms",
  dress: "Dresses",
  outerwear: "Outerwear",
  aksesori: "Accessories",
};

export function categoryName(
  locale: Locale,
  category: { name: string; slug: string } | null | undefined,
): string | undefined {
  if (!category) return undefined;
  if (locale === "id") return category.name;
  return CATEGORY_NAMES_EN[category.slug] ?? category.name;
}

export type { Dictionary };
